import json
import re

from requests import Response

from odoo.addons.sms.tests.common import SMSCase
from odoo.addons.sms_twilio.tests.common import MockSmsTwilioApi
from odoo.tests import tagged, users
from odoo.tests.common import TransactionCase


@tagged('post_install', '-at_install', 'twilio', 'twilio_manage')
class TestSmsTwilio(MockSmsTwilioApi, TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()

        cls.user_admin = cls.env.ref("base.user_admin")
        cls._setup_sms_twilio(cls.user_admin.company_id)

        cls.twilio_request_re = re.compile("https://api.twilio.com/2010-04-01/Accounts/(AC[\\d]{32})/(.*)")

    @classmethod
    def _request_handler(cls, session, request, **kwargs):
        url = request.url
        matching = cls.twilio_request_re.match(url)
        if matching:
            _sid = matching.group(1)
            right_part = matching.group(2)
            response = Response()
            response.status_code = 200
            if right_part == "IncomingPhoneNumbers.json":
                response.json = lambda: {
                    'incoming_phone_numbers': [
                        {'phone_number': '+32455998877'},
                        {'phone_number': '+32455665544'},
                    ],
                }
                return response
            elif right_part == "Messages.json":
                print("prout")
        return super()._request_handler(session, request, **kwargs)

    @users('admin')
    def test_manage_action_reload_numbers(self):
        wizard = self.env["sms.twilio.account.manage"].create({})
        action = wizard.action_reload_numbers()
        self.assertDictEqual(action, {
            'name': 'Manage Twilio SMS',
            'res_model': wizard._name,
            'res_id': wizard.id,
            'context': self.env.context,
            'type': 'ir.actions.act_window',
            'views': [(False, 'form')],
            'view_mode': 'form',
            'target': 'new',
        })


    @users('admin')
    def test_manage_action_send_test(self):
        wizard = self.env["sms.twilio.account.manage"].create({
            'sms_twilio_to_number': '+32455001122',
        })
        notif = wizard.action_send_test()
        self.assertDictEqual(notif, {
            'type': 'ir.actions.client',
            'tag': 'display_notification',
            'params': {
                'title': "Twilio SMS",
                'message': 'prout',
                'type': 'pipi',
                'sticky': False,
            }
        })
