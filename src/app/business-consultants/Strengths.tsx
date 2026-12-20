"use client";

import { useState } from "react";
import { roles } from "./areas";

const field = "mt-2 block w-full min-w-0 rounded-xl border border-[#dec4ca] bg-white p-3 font-normal";

export default function Strengths() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <>
      <fieldset className="min-w-0">
        <legend className="mb-2 text-lg">Which positions are you applying for?</legend>
        <p className="mb-4 font-normal">Choose at least one. For each position, tell us what you do best.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {roles.map(({title}, i) => (
            <label key={title} className="flex items-start gap-3">
              <input type="checkbox" name="area" value={title} checked={selected.includes(title)}
                required={i === 0 && selected.length === 0}
                onChange={event => setSelected(event.target.checked ? [...selected, title] : selected.filter(t => t !== title))}
                className="mt-1 size-4 shrink-0 accent-[#89445a]" />
              {title}
            </label>
          ))}
        </div>
      </fieldset>
      {roles.map(({title, skills}, index) => (
        <fieldset key={title} hidden={!selected.includes(title)} disabled={!selected.includes(title)}
          className="min-w-0 rounded-xl border border-[#dec4ca] p-4">
          <legend className="px-1 font-bold text-[#89445a]">{title}</legend>
          <label className="block min-w-0">Your strongest skill
            <select className={field} name={"strength-" + index} required defaultValue="">
              <option value="" disabled>Select one skill</option>
              {skills.map(({name}) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="mt-4 block">Show us how you used this skill
            <span className="mt-1 block text-sm font-normal">Give one example. What did you personally do and what improved? Include numbers if available.</span>
            <textarea className={field} name={"example-" + index} required rows={4} maxLength={1500} />
          </label>
        </fieldset>
      ))}
    </>
  );
}
