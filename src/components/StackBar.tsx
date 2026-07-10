import SectionEyebrow from './ui/SectionEyebrow';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';
import { coreStack } from '../data/skills';

export default function StackBar() {
  return (
    <Reveal>
      <SectionEyebrow index="00" label="Stack em produção" />
      <div className="flex flex-wrap gap-2">
        {coreStack.map((tech) => (
          <Badge key={tech} variant="port">
            {tech}
          </Badge>
        ))}
      </div>
    </Reveal>
  );
}
