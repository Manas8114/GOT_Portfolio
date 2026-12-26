import type { ReactNode } from 'react';
import { profile } from '@/lib/content/profile';
import { applyLabTheme, isLabTheme, LAB_THEMES } from '@/lib/lab-theme';
import { isSoundEnabled, playLabSound, setSoundEnabled } from '@/lib/lab-sound';

export interface CommandResult {
  output: ReactNode;
  announcement: string;
}

export const linkClassName =
  'break-all text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary motion-reduce:transition-none';

export const FORTUNES = [
  'All models are wrong; some are fast enough to benchmark twice.',
  'A safety shield you never inspect is just a very polite comment.',
  'First make it honest, then make it fast, then make it pretty.',
  'Before trusting a 3x speedup, ask what baseline it raced against.',
  'Explore early, exploit later, and always log your random seed.',
] as const;

let fortuneCounter = 0;

export function extraCommandResult(rawCommand: string, commandName: string, args: string[]): CommandResult | null {
  const argText = args.join(' ').trim();

  if (commandName === 'simulate') {
    if (argText !== 'astra') {
      return {
        announcement: 'Usage: simulate astra.',
        output: (
          <p>
            Usage: <span className="text-primary">simulate astra</span> (runs the documented O-RAN self-healing sequence).
          </p>
        ),
      };
    }
    playLabSound('chime');
    return {
      announcement: 'ASTRA self-healing sequence displayed.',
      output: (
        <pre className="overflow-x-auto font-mono text-xs leading-6 text-foreground">
{`[01] DETECT     O-RAN xApp telemetry anomaly flagged
[02] CLASSIFY   Fault class isolated (EWC-protected model)
[03] SIMULATE   Digital twin verifies recovery action
[04] HEAL       E2 interface dispatches autonomous fix
────────────────────────────────────────────────────────
Documented end-to-end time : ≈ 11.4 seconds
Manual NOC baseline        : 2–3 days`}
        </pre>
      ),
    };
  }

  if (commandName === 'bench') {
    if (argText !== 'cuda') {
      return {
        announcement: 'Usage: bench cuda.',
        output: (
          <p>
            Usage: <span className="text-primary">bench cuda</span> (displays documented BayesOpt-CUDA speed-ups).
          </p>
        ),
      };
    }
    return {
      announcement: 'BayesOpt-CUDA benchmark bars displayed.',
      output: (
        <pre className="overflow-x-auto font-mono text-xs leading-6 text-foreground">
{`BayesOpt-CUDA (separate documented measurements)
────────────────────────────────────────────────────────
Kernel-level tiled 16×16 RBF   ████████████████████ 3.26×
  baseline: PyTorch  |  hardware: not documented

FP16 mixed precision           █████████████▌       2.21×
  baseline: not documented  |  hardware: RTX 5080 / Blackwell`}
        </pre>
      ),
    };
  }

  if (commandName === 'theme') {
    if (!argText) {
      return {
        announcement: 'Theme options displayed.',
        output: (
          <p>
            Usage: <span className="text-primary">theme {'<brass|phosphor|blueprint>'}</span>. Available:{' '}
            {LAB_THEMES.map((t) => t.id).join(', ')}.
          </p>
        ),
      };
    }
    if (!isLabTheme(argText)) {
      return {
        announcement: `Unknown theme ${argText}.`,
        output: (
          <p>
            Unknown theme <span className="text-foreground">“{argText}”</span>. Try{' '}
            <span className="text-primary">brass</span>,{' '}
            <span className="text-primary">phosphor</span>, or{' '}
            <span className="text-primary">blueprint</span>.
          </p>
        ),
      };
    }
    applyLabTheme(argText);
    playLabSound('toggle');
    return {
      announcement: `Accent theme changed to ${argText}.`,
      output: (
        <p>
          Lab lamp switched to <span className="text-primary">{argText}</span>.
        </p>
      ),
    };
  }

  if (commandName === 'sound') {
    if (argText === 'on') {
      setSoundEnabled(true);
      return {
        announcement: 'Lab sound effects enabled.',
        output: <p>Lab audio cues: <span className="text-primary">on</span>.</p>,
      };
    }
    if (argText === 'off') {
      setSoundEnabled(false);
      return {
        announcement: 'Lab sound effects muted.',
        output: <p>Lab audio cues: <span className="text-foreground">off</span>.</p>,
      };
    }
    const current = isSoundEnabled() ? 'on' : 'off';
    return {
      announcement: `Sound is currently ${current}.`,
      output: (
        <p>
          Sound is currently <span className="text-primary">{current}</span>. Use{' '}
          <span className="text-primary">sound on</span> or{' '}
          <span className="text-primary">sound off</span>.
        </p>
      ),
    };
  }

  if (commandName === 'fortune') {
    const quote = FORTUNES[fortuneCounter % FORTUNES.length];
    fortuneCounter += 1;
    return {
      announcement: quote,
      output: <p className="italic text-foreground">“{quote}”</p>,
    };
  }

  if (commandName === 'coffee') {
    playLabSound('chime');
    return {
      announcement: 'Coffee brewed.',
      output: (
        <pre className="font-mono text-xs leading-5 text-primary">
{`   ( (
    ) )
  ........
  |      |]
  \\      /   Fresh pour. Ready for another epoch.
   \`----'`}
        </pre>
      ),
    };
  }

  if (commandName === 'ls') {
    return {
      announcement: 'Directory listing displayed.',
      output: (
        <p className="font-mono text-xs leading-6 text-foreground">
          about/  research/  projects/  notes/  achievements/  contact/  <span className="text-primary">thesis.txt</span>  Manas_Sharma_CV.pdf
        </p>
      ),
    };
  }

  if (commandName === 'cat' && argText === 'thesis.txt') {
    return {
      announcement: 'thesis.txt displayed.',
      output: (
        <p className="max-w-xl leading-6 text-foreground">
          Intelligent systems should do more than optimize a reward curve: they should stay bounded by verifiable safety rules, explain their decisions in plain language, and recover gracefully when the real world shifts.
        </p>
      ),
    };
  }

  if (commandName === 'date') {
    const now = new Date();
    let dublin = '';
    try {
      dublin = new Intl.DateTimeFormat('en-IE', {
        timeZone: 'Europe/Dublin',
        dateStyle: 'medium',
        timeStyle: 'medium',
      }).format(now);
    } catch {
      dublin = 'unavailable';
    }
    return {
      announcement: 'Local and Dublin time displayed.',
      output: (
        <div className="space-y-1">
          <p>Local: {now.toString()}</p>
          <p>Dublin: {dublin}</p>
        </div>
      ),
    };
  }

  if (commandName === 'cv') {
    playLabSound('chime');
    if (typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = '/Manas_Sharma_CV.pdf';
      anchor.download = 'Manas_Sharma_CV.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
    return {
      announcement: 'CV download started.',
      output: (
        <p>
          Downloading{' '}
          <a href="/Manas_Sharma_CV.pdf" download className={linkClassName}>
            Manas_Sharma_CV.pdf
          </a>
          …
        </p>
      ),
    };
  }

  if (rawCommand.toLowerCase() === 'sudo hire manas') {
    playLabSound('chime');
    return {
      announcement: 'Permission granted. Contact details shown.',
      output: (
        <div className="space-y-2">
          <p className="text-primary">Permission granted.</p>
          <p>
            Reach out directly at{' '}
            <a href={`mailto:${profile.email}`} className={linkClassName}>
              {profile.email}
            </a>{' '}
            or browse{' '}
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className={linkClassName}>
              LinkedIn
            </a>
            .
          </p>
        </div>
      ),
    };
  }

  return null;
}
