import { registry } from "@web/core/registry";
import { htmlField, HtmlField } from "@html_editor/fields/html_field";
import { MoveNodePlugin } from "@html_editor/main/movenode_plugin";

class NotesHtmlField extends HtmlField {
    getConfig() {
        const config = super.getConfig();
        config.Plugins = config.Plugins.filter((plugin) => plugin !== MoveNodePlugin);
        return config;
    }
}

export const notesHtmlField = { ...htmlField, component: NotesHtmlField };
registry.category("fields").add("calendar_notes_html", notesHtmlField);
