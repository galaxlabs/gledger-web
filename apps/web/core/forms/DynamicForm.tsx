"use client";

import React from "react";
import { FormSchema, FieldSchema } from "./schema";
import { evalExpr } from "./eval";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type AnyObj = Record<string, any>;

export default function DynamicForm({
  schema,
  value,
  onChange,
}: {
  schema: FormSchema;
  value: AnyObj;
  onChange: (next: AnyObj) => void;
}) {
  function setField(name: string, v: any) {
    onChange({ ...value, [name]: v });
  }

  function isVisible(f: FieldSchema) {
    if (!f.dependsOn) return true;

    const ok = evalExpr(f.dependsOn, value);
    const mode = f.dependsMode ?? "show";
    return mode === "show" ? ok : !ok;
  }

  function isRequired(f: FieldSchema) {
    if (f.requiredIf) return evalExpr(f.requiredIf, value);
    return !!f.required;
  }

  function isReadOnly(f: FieldSchema) {
    if (f.readOnlyIf) return evalExpr(f.readOnlyIf, value);
    return false;
  }

  return (
    <div className="space-y-4">
      {schema.sections.map((sec, idx) => (
        <div key={idx} className="border rounded-md p-4">
          {(sec.title || sec.description) && (
            <div className="mb-4">
              {sec.title && <div className="font-semibold">{sec.title}</div>}
              {sec.description && (
                <div className="text-sm text-muted-foreground">
                  {sec.description}
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-12 gap-4">
            {sec.fields
              .filter(isVisible)
              .map((f) => {
                const col = f.colSpan ?? 12;
                const required = isRequired(f);
                const readOnly = isReadOnly(f);

                return (
                  <div key={f.name} className={cn(`col-span-12 md:col-span-${col}`, "space-y-2")}>
                    <Label className="g-field">
                      {f.label}
                      {required && <span className="text-destructive"> *</span>}
                    </Label>

                    {renderField(f, value[f.name], setField, readOnly)}
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderField(
  f: FieldSchema,
  v: any,
  setField: (name: string, v: any) => void,
  readOnly: boolean
) {
  switch (f.type) {
    case "textarea":
      return (
        <Textarea
          className="w-full min-h-28 text-[15px]"
          placeholder={f.placeholder}
          value={v ?? ""}
          onChange={(e) => setField(f.name, e.target.value)}
          disabled={readOnly}
        />
      );

    case "checkbox":
      return (
        <div className="flex items-center gap-2 h-11">
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={!!v}
            onChange={(e) => setField(f.name, e.target.checked)}
            disabled={readOnly}
          />
          <span className="text-sm text-muted-foreground">
            {f.placeholder ?? ""}
          </span>
        </div>
      );

    // select support can be added later using shadcn Select
    // (keeping simple for now)
    default:
      return (
        <Input
          className="g-input"
          placeholder={f.placeholder}
          value={v ?? ""}
          onChange={(e) => setField(f.name, e.target.value)}
          disabled={readOnly}
        />
      );
  }
}
