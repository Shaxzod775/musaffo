"""Thread item converter для конвертации ChatKit items в Agent input."""

from __future__ import annotations

from chatkit.types import (
    AssistantMessageContent,
    AssistantMessageItem,
    HiddenContextItem,
    ThreadItem,
    UserMessageItem,
)
from openai.types.responses import (
    EasyInputMessageParam,
    ResponseInputContentParam,
    ResponseInputTextParam,
)


class BasicThreadItemConverter:
    """Базовый конвертер для преобразования ChatKit thread items в agent input."""

    async def to_agent_input(
        self, items: ThreadItem | list[ThreadItem]
    ) -> list[EasyInputMessageParam]:
        """Конвертирует ChatKit thread items в формат для агента."""
        if isinstance(items, ThreadItem):
            items = [items]

        result: list[EasyInputMessageParam] = []
        for item in items:
            converted = await self._convert_single_item(item)
            if converted:
                result.append(converted)
        return result

    async def _convert_single_item(
        self, item: ThreadItem
    ) -> EasyInputMessageParam | None:
        """Конвертирует один thread item."""
        if isinstance(item, UserMessageItem):
            # Конвертируем сообщение пользователя
            content_parts: list[ResponseInputContentParam] = []
            for content_item in item.content:
                if hasattr(content_item, "text"):
                    content_parts.append(
                        ResponseInputTextParam(type="input_text", text=content_item.text)
                    )

            if content_parts:
                return EasyInputMessageParam(
                    type="message",
                    role="user",
                    content=content_parts,
                )

        elif isinstance(item, AssistantMessageItem):
            # Конвертируем сообщение ассистента
            text_content = ""
            for content_item in item.content:
                if isinstance(content_item, AssistantMessageContent):
                    text_content += content_item.text

            if text_content:
                return EasyInputMessageParam(
                    type="message",
                    role="assistant",
                    content=[ResponseInputTextParam(type="input_text", text=text_content)],
                )

        elif isinstance(item, HiddenContextItem):
            # Скрытый контекст добавляем как user message
            return EasyInputMessageParam(
                type="message",
                role="user",
                content=[ResponseInputTextParam(type="input_text", text=item.content)],
            )

        return None
