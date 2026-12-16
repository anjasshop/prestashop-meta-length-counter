<?php
/**
 * Meta Length Counter for PrestaShop
 *
 * Shows "used / recommended" characters (60 / 160) next to every
 * meta title and meta description field in the back office.
 * Back office only, no overrides, no database tables.
 *
 * @author    anjasshop.ch
 * @copyright 2026 anjasshop.ch
 * @license   https://opensource.org/licenses/MIT MIT License
 */
if (!defined('_PS_VERSION_')) {
    exit;
}

class Metalengthcounter extends Module
{
    public function __construct()
    {
        $this->name = 'metalengthcounter';
        $this->tab = 'administration';
        $this->version = '1.0.0';
        $this->author = 'anjasshop.ch';
        $this->need_instance = 0;
        $this->bootstrap = true;
        parent::__construct();

        $this->displayName = $this->l('Meta Length Counter');
        $this->description = $this->l('Shows used / recommended characters (60 / 160) for meta title and meta description in the back office.');
        $this->ps_versions_compliancy = array('min' => '9.0.0', 'max' => _PS_VERSION_);
    }

    public function install()
    {
        return parent::install() && $this->registerHook('displayBackOfficeHeader');
    }

    public function hookDisplayBackOfficeHeader($params)
    {
        if (!$this->active) {
            return '';
        }
        $iso = isset($this->context->language->iso_code) ? $this->context->language->iso_code : 'en';
        $js = Tools::file_get_contents(dirname(__FILE__) . '/views/js/metalengthcounter.js');

        return '<script>window.MLC_LANG=' . json_encode((string) $iso) . ';' . $js . '</script>';
    }

    public function getContent()
    {
        return '<div class="panel"><h3>' . $this->displayName . '</h3><p>'
            . $this->l('Nothing to configure. Open any product, category or CMS page and look at the SEO fields.')
            . '</p><p>Free module by <a href="https://www.anjasshop.ch" target="_blank" rel="noopener">anjasshop.ch</a></p></div>';
    }
}
