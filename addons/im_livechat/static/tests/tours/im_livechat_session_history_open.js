import { registry } from "@web/core/registry";

registry.category("web_tour.tours").add("im_livechat_session_history_open", {
    steps: () => [
        {
<<<<<<< 0068adf1ac3eade52c9f84f85a8a684bcb73486c
            trigger: "body:has(.o_action_manager)",
            run: "click && press ctrl+k",
        },
        {
            trigger: ".o_command_palette_search input",
            run: "fill /",
        },
        {
            trigger: ".o_command_palette_search input",
            run: "fill Sessions",
        },
        {
            trigger: ".o_command:contains(All Conversations)",
            run: "click",
        },
        {
||||||| 0a2f26b6debded1c669649130295fd9d316030f1
            trigger: "body:has(.o_action_manager)",
            run: "click && press ctrl+k",
        },
        {
            trigger: ".o_command_palette_search input",
            run: "fill /",
        },
        {
            trigger: ".o_command_palette_search input",
            run: "fill Sessions",
        },
        {
            trigger: ".o_command:contains(Live Chat / Sessions)",
            run: "click",
        },
        {
=======
>>>>>>> d6e320e7d7b986e886eec068ec889c58164e8d1f
            trigger: ".o_switch_view[data-tooltip='List']",
            run: "click",
        },
        {
            trigger: ".o_data_cell:contains('test 2')",
            run: "click",
        },
        {
            trigger: ".o-mail-Message-content:contains('Test Channel 2 Msg')",
        },
        {
            trigger: ".oi-chevron-right",
            run: "click",
        },
        {
            trigger: ".o-mail-Message-content:contains('Test Channel 1 Msg')",
        },
    ],
});
