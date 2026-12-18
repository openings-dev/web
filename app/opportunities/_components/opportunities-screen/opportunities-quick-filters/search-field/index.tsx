import * as React from "react";
import { Search } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { Input } from "@/components/ui/input";
import { getFactLabel } from "../../../opportunity-details/facts";

import type { SearchFieldProps } from "./types";

export function SearchField({
  filters,
  options,
  onFieldChange,
  onSearchSubmitted,
}: SearchFieldProps): React.ReactNode {
  const { messages, locale } = useI18n();
  const { workspace, filters: copy } = messages.opportunities;
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const suggestions = options.technologies
    .filter(({ value }) => !filters.technologies.includes(value))
    .map(({ value, count }) => ({ value, count, label: getFactLabel(value, locale) }))
    .filter(({ label }) => label.toLowerCase().includes(filters.searchText.trim().toLowerCase()))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const expanded = open && suggestions.length > 0;
  const selected = expanded ? suggestions[active] : undefined;

  function dismiss() {
    setOpen(false);
    setActive(-1);
  }

  function choose(value: string) {
    onFieldChange("searchText", "");
    onFieldChange("technologies", [...filters.technologies, value]);
    dismiss();
  }

  return (
    <div className="relative min-w-0">
      <Input
        id="opportunity-quick-search"
        role="combobox"
        type="search"
        autoComplete="off"
        aria-label={copy.searchLabel}
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={expanded ? "opportunity-suggestions" : undefined}
        aria-activedescendant={selected ? "technology-" + active : undefined}
        value={filters.searchText}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setOpen(true);
          setActive(-1);
          onFieldChange("searchText", event.target.value);
        }}
        onBlur={(event) => {
          dismiss();
          onSearchSubmitted(event.currentTarget.value);
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape" && expanded) {
            event.preventDefault();
            dismiss();
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            if (!suggestions.length) return;
            event.preventDefault();
            setOpen(true);
            setActive(
              event.key === "ArrowDown"
                ? (active + 1) % suggestions.length
                : (active <= 0 ? suggestions.length : active) - 1,
            );
          } else if (event.key === "Enter") {
            if (selected) choose(selected.value);
            else {
              dismiss();
              onSearchSubmitted(event.currentTarget.value);
            }
          }
        }}
        placeholder={workspace.shortSearch}
        title={workspace.search}
        containerClassName="h-[54px] gap-3 rounded-[13px] bg-paper px-3 @lg:px-4 [&_svg]:size-5"
        className="text-ellipsis md:text-base @min-[64rem]:text-[17px]"
        leadingVisual={<Search />}
      />
      {expanded && (
        <ul
          role="listbox"
          id="opportunity-suggestions"
          aria-label={copy.stackLabel}
          className="absolute inset-x-0 top-full z-30 mt-2 rounded-card border border-line bg-surface-elevated p-2 shadow-floating-md"
        >
          {suggestions.map(({ value, label, count }, index) => (
            <li
              key={value}
              id={"technology-" + index}
              role="option"
              aria-selected={active === index}
              className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-control px-3 text-sm hover:bg-surface-muted aria-selected:bg-primary-soft"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(value)}
            >
              <span>{label}</span>
              <span className="text-muted-foreground">{count.toLocaleString(locale)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
