import { patch } from "@web/core/utils/patch";
import { useQrcodePayment } from "@pos_self_order/overrides/utils/qrcode_payment_mixin";
import { TicketScreen } from "@point_of_sale/app/screens/ticket_screen/ticket_screen";

patch(TicketScreen.prototype, {
    setup() {
        super.setup(...arguments);
        useQrcodePayment();
    }
});
