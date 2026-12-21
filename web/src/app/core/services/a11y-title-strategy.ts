import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { SITE_URL, SeoService } from './seo.service';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;
const SERVICE_TYPES: Record<string, string> = {
  ANGULAR: 'Migración de sitios web a Angular',
  N8N: 'Automatización de procesos con n8n',
  TUTORING: 'Tutorías de DAW y DAM'
};

/**
 * Título y metadatos de cada ruta. Las claves salen de `titleKey`:
 * `ROUTE.ANGULAR` → `SEO.ANGULAR.TITLE` / `SEO.ANGULAR.DESCRIPTION`.
 */
@Injectable({ providedIn: 'root' })
export class A11yTitleStrategy extends TitleStrategy {
  private readonly translate = inject(TranslateService);
  private readonly seo = inject(SeoService);
  private snapshot?: RouterStateSnapshot;

  constructor() {
    super();
    this.translate.onLangChange.subscribe(() => {
      if (this.snapshot) this.updateTitle(this.snapshot);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.snapshot = snapshot;
    const route: ActivatedRouteSnapshot | null | undefined = snapshot.root.firstChild;
    const titleKey = route?.data?.['titleKey'] as string | undefined;
    const page = titleKey?.replace('ROUTE.', '') ?? 'PORTFOLIO';

    const title = this.text(`SEO.${page}.TITLE`) ?? this.text('SEO.PORTFOLIO.TITLE') ?? 'Nomacoda';
    const description =
      this.text(`SEO.${page}.DESCRIPTION`) ?? this.text('SEO.PORTFOLIO.DESCRIPTION') ?? '';
    const path = this.canonicalPath(page, route, snapshot.url);

    this.seo.apply({
      title,
      description,
      path,
      jsonLd: this.jsonLd(page, title, description, path)
    });
  }

  /** Datos estructurados por ruta; enlazan con la entidad definida en `index.html` por `@id`. */
  private jsonLd(
    page: string,
    title: string,
    description: string,
    path: string | null
  ): Record<string, unknown> | undefined {
    const url = path === null ? undefined : SITE_URL + path;
    const provider = { '@id': ORGANIZATION_ID };

    if (page === 'ABOUT') {
      return {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: title,
        description,
        url,
        mainEntity: { '@id': PERSON_ID }
      };
    }

    const serviceType = SERVICE_TYPES[page];
    if (serviceType) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title.split(' | ')[0],
        description,
        url,
        serviceType,
        provider,
        areaServed: ['ES', 'Worldwide'],
        inLanguage: this.translate.currentLang
      };
    }
    return undefined;
  }

  /** Las secciones del one-pager comparten contenido: su canónica es la portada. */
  private canonicalPath(
    page: string,
    route: ActivatedRouteSnapshot | null | undefined,
    url: string | undefined
  ): string | null {
    if (page === 'NOT_FOUND') return null;
    if (route?.data?.['onePager']) return '/';
    return url?.split(/[?#]/)[0] || '/';
  }

  /** Traducción de la clave, o `null` si no existe. */
  private text(key: string): string | null {
    const value = this.translate.instant(key) as string;
    return value && value !== key ? value : null;
  }
}
