import { PosConfig } from "@point_of_sale/app/models/pos_config";
import { patch } from "@web/core/utils/patch";

patch(PosConfig.prototype, {
    get useProxy() {
        return super.useProxy || (this.iot_device_ids && this.iot_device_ids.length > 0);
    },
    get isShareable() {
        return super.isShareable || this.module_pos_restaurant;
    },
    get shouldLoadOrder() {
        const session = this.models["pos.session"].getFirst();
        return super.shouldLoadOrder || session._self_ordering;
    },
    get isSelfOrdering() {
        return this.self_ordering_mode === "mobile" && this.self_ordering_service_mode === "table";
    },
});
