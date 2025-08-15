/** @odoo-module **/

import { registry } from "@web/core/registry";

registry.category("web_tour.tours").add("change_chatbot_step_type", {
    steps: () => [
        {
            content: "Open an existing script",
            trigger: ".o_field_cell[data-tooltip='Clear Answer Test Bot']",
            run: "click",
        },
        {
            content: "Open first step",
            trigger: '.o_row_draggable .o_field_cell:contains("Question")',
            run: "click",
        },
        {
            content: "Change step type to 'text'",
            trigger: 'div[name="step_type"] select',
            run: function (el) {
                el.anchor.value = '"text"';
                el.anchor.dispatchEvent(new Event("change", { bubbles: true }));
            },
        },
        {
            content: "Verify answers cleared",
            trigger: ".btn-primary:contains('Save')",
            run: "click",
        },
        {
            trigger: ".o_form_button_save",
            run: "click",
        },
        {
<<<<<<< 39241cec016a0999bfeb544d37bbf335a5f26060
            trigger: ".o_form_saved",
||||||| ba525bf483159351a54a0955486936bd14435eb0
            trigger: ".o_form_view",
=======
            // Ensure form is properly saved, in which case the save button is hidden.
            trigger: ".o_form_button_save:not(:visible)",
>>>>>>> c6f8a77b532253416c99cdf8566050a9e16cf840
        },
    ],
});
