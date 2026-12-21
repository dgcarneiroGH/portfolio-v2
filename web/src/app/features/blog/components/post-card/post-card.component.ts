import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  OnChanges
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SanityService } from '../../../../core/services/sanity.service';
import { BLOG_FILTERS } from '../../constants/blog-filter.constants';
import { PostCategoryType } from '../../models/blog-filter.model';
import { SanityImage } from '../../../../core/models/sanity.models';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostCardComponent implements OnChanges {
  private _sanityService = inject(SanityService);

  @Input() title!: string;
  @Input() date!: Date;
  @Input() image?: SanityImage;
  @Input() excerpt!: string;
  @Input() slug!: string;
  @Input() currentLocale!: string;
  @Input() category?: string;
  /** Tarjeta destacada (la más reciente del listado): chip de categoría en vez de punto. */
  @Input() featured = false;

  get categoryLabel(): string | null {
    if (!this.category) return null;
    const filter = BLOG_FILTERS.find((f) => f.category === this.category);
    return filter ? filter.label : null;
  }

  /** Clase de tema que fija el color de acento según la categoría. */
  get themeClass(): string {
    switch (this.category) {
      case PostCategoryType.NEWS:
        return 'post-card--news';
      case PostCategoryType.CODERS4CHANGE:
        return 'post-card--coders4change';
      case PostCategoryType.MINDFUL_CODE:
        return 'post-card--mindful-code';
      case PostCategoryType.N8N_WORKFLOWS:
        return 'post-card--n8n-workflows';
      default:
        return 'post-card--default';
    }
  }

  /** Anchos del srcset de la imagen de fondo (proporción 3:2). */
  private static readonly _IMAGE_WIDTHS = [480, 800, 1200];

  /** URL base y srcset, calculados solo cuando cambia la imagen. */
  bgUrl = '';
  bgSrcset = '';

  ngOnChanges(): void {
    if (!this.image) {
      this.bgUrl = '';
      this.bgSrcset = '';
      return;
    }

    const sources = PostCardComponent._IMAGE_WIDTHS.map((w) => {
      const base =
        this._sanityService
          .imageBuilder(this.image)
          .width(w)
          .height(Math.round((w * 2) / 3))
          .url() ?? '';
      return { w, url: base && `${base}&fm=webp&q=70` };
    });

    this.bgUrl = sources[1].url;
    this.bgSrcset = sources[1].url
      ? sources.map((s) => `${s.url} ${s.w}w`).join(', ')
      : '';
  }
}
