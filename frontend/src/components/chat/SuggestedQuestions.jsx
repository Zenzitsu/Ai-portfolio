import { Sparkles } from 'lucide-react';
import { suggestedQuestions } from '../../data/portfolio';

export default function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestedQuestions.map((q) => (
        <button
          key={q}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(q)}
          className="inline-flex items-center gap-1.5 rounded-pill border border-[#E5E5E0] bg-white px-3.5 py-2 text-xs font-medium text-[#0B0B0B] transition hover:border-brand-orange hover:bg-brand-orange hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkles className="h-3 w-3 text-brand-orange group-hover:text-white" />
          {q}
        </button>
      ))}
    </div>
  );
}
