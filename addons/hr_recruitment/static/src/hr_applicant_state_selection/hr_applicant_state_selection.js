import { registry } from '@web/core/registry';
import {
    StateSelectionField,
    stateSelectionField,
} from "@web/views/fields/state_selection/state_selection_field";

const STATUS_COLOR_PREFIX = 'o_status o_status_bubble mx-0 o_color_bubble_';

const STATUS_COLORS = {
    "normal": 21,
    "done": 20,
    "waiting": 22,
    "blocked": 23,
};

export class HrApplicantStateSelectionField extends StateSelectionField {
    setup() {
        super.setup();
        this.colorPrefix = STATUS_COLOR_PREFIX;
        this.colors = STATUS_COLORS;
    }
}

export const hrApplicantStateSelectionField = {
    ...stateSelectionField,
    component: HrApplicantStateSelectionField,
};

registry.category("fields").add("hr_applicant_state_selection", hrApplicantStateSelectionField);
