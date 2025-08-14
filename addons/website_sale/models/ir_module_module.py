# Part of Odoo. See LICENSE file for full copyright and licensing details.

import logging

from odoo import api, models
from odoo.tools import SQL, split_every

_logger = logging.getLogger(__name__)


class IrModuleModule(models.Model):
    _name = 'ir.module.module'
    _description = 'Module'
    _inherit = ['ir.module.module']

    @api.model
    def _load_module_terms(self, modules, langs, overwrite=False, imported_module=False):
        # Add missing website_sale specific translations
        res = super()._load_module_terms(modules, langs, overwrite=overwrite, imported_module=imported_module)

        langs = [lang for lang in langs if lang != 'en_US']  # keep translatable langs
        if not (langs and modules):
            return res

        def set_field(fname):
            lang_items = (SQL(f'%(lang)s, o_step.{fname}->>%(lang)s', lang=lang) for lang in langs)
            update_jsonb_list = (
                SQL('jsonb_build_object(%s)', SQL(', ').join(items))
                for items in split_every(50, lang_items)  # psql functions take max 100 args
            )
            update_jsonb = SQL(' || ').join(update_jsonb_list)
            fst, snd = (f'step.{fname}', '%s') if overwrite else ('%s', f'step.{fname}')
            return SQL(f'{fname} = {fst} || {snd}', update_jsonb)

        default_steps = self.env['website.checkout.step'].search([('website_id', '=', False)])
        set_fields = (set_field(fname) for fname, f in default_steps._fields.items() if f.translate)
        self.env.cr.execute(SQL(
            '''
            UPDATE website_checkout_step step
               SET %(set_fields)s
              FROM website_checkout_step o_step
              JOIN website_checkout_step s_step
                ON o_step.step_href = s_step.step_href
             WHERE o_step.website_id IS NULL
               AND s_step.website_id IS NOT NULL
               AND step.id = s_step.id
            ''',
            set_fields=SQL(', ').join(set_fields),
        ))
        return res
