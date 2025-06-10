import { _t } from "@web/core/l10n/translation";
import { escape } from "@web/core/utils/strings";
import { formatList } from "@web/core/l10n/utils";
import { markup, Component } from "@odoo/owl";
import { usePopover } from "@web/core/popover/popover_hook";

import { RecipientList } from "@mail/core/web/recipient_list";
import { Thread } from "@mail/core/common/thread_model";

/**
 * Will be removed in master
 * @deprecated
 */
export class BaseRecipientsList extends Component {
    static template = "mail.BaseRecipientsList";
    static components = {};
    static props = { thread: { type: Thread } };

    setup() {
        this.recipientsPopover = usePopover(RecipientList);
    }

    /** @returns {Markup} */
    getRecipientListToHTML() {
        const recipients = this.props.thread.recipients.slice(0, 5).map((
<<<<<<< 1b8f9987a7da16e6b81d70481255006dfc6d896a
            { partner }) => {
||||||| bd1d93bbb50b0723f3e219df683b909b9a7f7d8b
            { partner }) => {
                const text = partner.email ? partner.emailWithoutDomain : partner.name;
=======
            { partner, displayName }) => {
                const text = (partner.email && partner.emailWithoutDomain) || displayName;
>>>>>>> 6081b4a9eec1b064595244b4134089b24fdad0d2
                return `<span class="text-muted" title="${escape(
                    partner.email || _t("no email address")
                )}">${escape(partner.name)}</span>`;
            });
        if (this.props.thread.recipients.length > 5) {
            recipients.push(escape(
                _t("%(recipientCount)s more", {
                    recipientCount: this.props.thread.recipients.length - 5}))
            );
        }
        return markup(formatList(recipients));
    }

    /** @param {Event} ev */
    onClickRecipientList(ev) {
        if (this.recipientsPopover.isOpen) {
            return this.recipientsPopover.close();
        }
        this.recipientsPopover.open(ev.target, {
            thread: this.props.thread
        });
    }
};
