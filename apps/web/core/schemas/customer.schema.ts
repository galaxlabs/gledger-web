import { FormSchema } from "@/core/forms/schema";

export const CustomerSchema: FormSchema = {
  entity: "customer",
  title: "Customer",
  sections: [
    {
      title: "Basic Info",
      description: "Old-style wide fields, ERP layout.",
      fields: [
        {
          name: "name",
          label: "Customer Name",
          type: "text",
          colSpan: 8,
          placeholder: "e.g. Alpha Traders",
          required: true,
        },
        {
          name: "isTaxable",
          label: "Taxable?",
          type: "checkbox",
          colSpan: 4,
          placeholder: "Enable tax fields",
        },
        {
          name: "taxId",
          label: "Tax ID",
          type: "text",
          colSpan: 6,
          placeholder: "VAT / GST / NTN",
          dependsOn: "isTaxable == true",   // show only if taxable
          requiredIf: "isTaxable == true",
        },
      ],
    },
    {
      title: "Contact",
      fields: [
        { name: "phone", label: "Phone", type: "text", colSpan: 6, placeholder: "0300..." },
        { name: "email", label: "Email", type: "text", colSpan: 6, placeholder: "name@company.com" },
      ],
    },
    {
      title: "Status",
      fields: [
        {
          name: "status",
          label: "Status",
          type: "text",
          colSpan: 4,
          placeholder: 'active / disabled',
        },
      ],
    },
  ],
};
