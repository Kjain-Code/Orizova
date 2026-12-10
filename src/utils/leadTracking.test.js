import { installLeadTracking, trackFormLead, pageType } from './leadTracking';

describe('lead tracking', () => {
  beforeAll(() => installLeadTracking());
  beforeEach(() => {
    window.gtag = jest.fn();
    window.fbq = jest.fn();
    document.body.innerHTML = `
      <header><a id="nav-wa" href="https://wa.me/917060824503?text=hi">WA</a></header>
      <section class="svc-hero"><a id="call" href="tel:+917060824503">Call</a></section>
      <div data-cta="pricing_plan"><a id="plan" href="https://wa.me/917060824503?text=plan"><span id="inner">Choose</span></a></div>
      <a id="float" class="float-btn float-whatsapp" href="https://wa.me/917060824503">f</a>
      <a id="mail" href="mailto:test@example.com">mail</a>
      <a id="normal" href="/services/seo">SEO</a>`;
    // jsdom does not navigate on click; stop any default action anyway.
    document.addEventListener('click', (e) => e.preventDefault(), { once: true });
  });

  const click = (id) => document.getElementById(id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

  test('WhatsApp click in navbar → GA4 whatsapp_click + Pixel Contact', () => {
    click('nav-wa');
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ method: 'whatsapp', link_location: 'navbar' }));
    expect(window.fbq).toHaveBeenCalledWith('track', 'Contact', expect.objectContaining({ content_name: 'whatsapp' }));
  });

  test('phone click reports its section', () => {
    click('call');
    expect(window.gtag).toHaveBeenCalledWith('event', 'phone_click', expect.objectContaining({ link_location: 'svc-hero' }));
  });

  test('click on a child element uses data-cta label', () => {
    click('inner');
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ link_location: 'pricing_plan' }));
  });

  test('floating button and email are labelled', () => {
    click('float');
    click('mail');
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ link_location: 'floating_button' }));
    expect(window.gtag).toHaveBeenCalledWith('event', 'email_click', expect.anything());
  });

  test('ordinary links send nothing', () => {
    click('normal');
    expect(window.gtag).not.toHaveBeenCalled();
    expect(window.fbq).not.toHaveBeenCalled();
  });

  test('form lead → generate_lead + Lead, no personal data', () => {
    trackFormLead({ name: 'A', phone: '999', service: 'SEO', budget: 'Not sure yet' });
    const params = window.gtag.mock.calls[0][2];
    expect(window.gtag.mock.calls[0][1]).toBe('generate_lead');
    expect(params).toEqual(expect.objectContaining({ form_service: 'SEO' }));
    expect(JSON.stringify(params)).not.toMatch(/999|"A"/);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', expect.anything());
  });

  test('works when no analytics is loaded', () => {
    delete window.gtag; delete window.fbq;
    expect(() => click('nav-wa')).not.toThrow();
  });

  test('with GTM: pushes dataLayer events instead of gtag', () => {
    window.__ORZ_GTM__ = 'GTM-TEST';
    window.dataLayer = [];
    click('call');
    trackFormLead({ service: 'SEO', name: 'Secret Name' });
    expect(window.gtag).not.toHaveBeenCalled();
    expect(window.dataLayer[0]).toEqual(expect.objectContaining({ event: 'phone_click', method: 'phone', link_location: 'svc-hero' }));
    expect(window.dataLayer[1]).toEqual(expect.objectContaining({ event: 'generate_lead', form_service: 'SEO' }));
    expect(JSON.stringify(window.dataLayer)).not.toMatch(/Secret Name/);
    expect(window.fbq).toHaveBeenCalledTimes(2);
    delete window.__ORZ_GTM__;
  });

  test('page types', () => {
    expect(pageType('/locations/noida/seo')).toBe('city_service');
    expect(pageType('/locations/noida')).toBe('city');
    expect(pageType('/services/seo')).toBe('service');
    expect(pageType('/blog/seo-cost-india')).toBe('blog_post');
  });
});
