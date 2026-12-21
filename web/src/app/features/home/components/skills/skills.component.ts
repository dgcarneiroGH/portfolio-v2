import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SKILLS } from '../../constants/skills.constants';
import { Skill } from '../../interfaces/skill.interface';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule]
})
export class SkillsComponent {
  readonly skills: Skill[] = SKILLS;
}
