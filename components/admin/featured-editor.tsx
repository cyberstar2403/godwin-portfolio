"use client";

import { useActionState, useState } from "react";
import { saveFeatured } from "@/app/admin/actions";
import { AdminFeedback } from "@/components/admin/feedback";

type Candidate = { id: string; title: string };

export function FeaturedEditor({ candidates, order, version }: {
  candidates: Candidate[];
  order: string[];
  version: number;
}) {
  const [selected, setSelected] = useState(order);
  const [state, action, pending] = useActionState(saveFeatured, {});
  const [candidate, setCandidate] = useState("");
  const names = new Map(candidates.map(({ id, title }) => [id, title]));
  const available = candidates.filter(({ id }) => !selected.includes(id));

  function move(index: number, step: number) {
    const next = [...selected];
    const [item] = next.splice(index, 1);
    next.splice(index + step, 0, item);
    setSelected(next);
  }

  return (
    <form className="admin-form" action={action}>
      <p>Choose up to three published projects. The gallery follows this order.</p>
      <input name="featured" type="hidden" value={JSON.stringify(selected)} />
      <input name="orderVersion" type="hidden" value={state.orderVersion ?? version} />
      {selected.length > 0 ? (
        <ol className="admin-featured-list">
          {selected.map((id, index) => (
            <li key={id}>
              <strong>{names.get(id) ?? "Project unavailable"}</strong>
              <div className="admin-actions">
                <button className="admin-button" type="button" aria-label={`Move up: ${names.get(id)}`} disabled={pending || index === 0} onClick={() => move(index, -1)}>Move up</button>
                <button className="admin-button" type="button" aria-label={`Move down: ${names.get(id)}`} disabled={pending || index === selected.length - 1} onClick={() => move(index, 1)}>Move down</button>
                <button className="admin-button" type="button" aria-label={`Remove ${names.get(id)} from the gallery`} disabled={pending} onClick={() => setSelected(selected.filter((entry) => entry !== id))}>Remove</button>
              </div>
            </li>
          ))}
        </ol>
      ) : <p>No projects are featured.</p>}
      {available.length > 0 && selected.length < 3 && (
        <div className="admin-feature-add">
          <label>Published project
            <select value={candidate} onChange={(event) => setCandidate(event.target.value)}>
              <option value="">Choose a project</option>
              {available.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
          <button className="admin-button" type="button" disabled={pending || !candidate} onClick={() => {
            setSelected([...selected, candidate]);
            setCandidate("");
          }}>Add to gallery</button>
        </div>
      )}
      <AdminFeedback error={state.error} message={state.message} />
      <button className="admin-button admin-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save homepage order"}</button>
    </form>
  );
}
