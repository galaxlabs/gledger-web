"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const schema = z.object({
  customerName: z.string().min(1),
  isTaxable: z.boolean().default(false),
  taxId: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function Page() {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { isTaxable: false },
  });

  const isTaxable = watch("isTaxable");

  const onSubmit = (data: FormData) => {
    console.log("invoice:", data);
  };

  return (
    <div className="max-w-5xl space-y-4">
      <div className="border rounded-md p-4">
        <h1 className="text-lg font-semibold">New Sales Invoice</h1>
        <p className="text-sm text-muted-foreground">
          Old-style wide form with dependent fields.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="border rounded-md p-4">
        <div className="grid grid-cols-12 gap-4">
          {/* Wide fields */}
          <div className="col-span-12 md:col-span-8 space-y-2">
            <Label className="g-field">Customer</Label>
            <Input className="g-input" {...register("customerName")} />
            {errors.customerName && (
              <p className="text-sm text-destructive">Customer is required</p>
            )}
          </div>

          {/* Checkbox style (simple) */}
          <div className="col-span-12 md:col-span-4 space-y-2">
            <Label className="g-field">Taxable?</Label>
            <div className="flex items-center gap-2 h-11">
              <input
                type="checkbox"
                className="h-4 w-4"
                {...register("isTaxable")}
              />
              <span className="text-sm">Enable tax fields</span>
            </div>
          </div>

          {/* Dependent field: show only if isTaxable */}
          <div
            className={cn(
              "col-span-12 md:col-span-6 space-y-2",
              !isTaxable && "hidden"
            )}
          >
            <Label className="g-field">Tax ID</Label>
            <Input className="g-input" placeholder="e.g. VAT / GST number" {...register("taxId")} />
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <Button type="submit">Save</Button>
          <Button type="button" variant="outline">Cancel</Button>
        </div>
      </form>
    </div>
  );
}
