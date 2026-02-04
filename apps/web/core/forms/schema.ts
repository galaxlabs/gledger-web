export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "checkbox"
  | "select";

export type FieldOption = { label: string; value: string };

export type DependsMode = "show" | "hide";

export type FieldSchema = {
  name: string;                // universal field key e.g. "name", "taxId"
  label: string;
  type: FieldType;

  // layout
  colSpan?: number;            // 1..12 (default 12)
  placeholder?: string;

  // behavior
  defaultValue?: any;
  options?: FieldOption[];     // for select

  // rules
  required?: boolean;
  dependsOn?: string;          // expression: "isTaxable == true"
  dependsMode?: DependsMode;   // default "show"

  requiredIf?: string;         // expression
  readOnlyIf?: string;         // expression
};

export type SectionSchema = {
  title?: string;
  description?: string;
  columns?: 12;                // keep 12-grid for now
  fields: FieldSchema[];
};

export type FormSchema = {
  entity: string;              // "customer"
  title: string;
  sections: SectionSchema[];
};
