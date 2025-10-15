import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";
import type { PaymentInstallment, InclusionItem } from "@shared/schema";

interface PaymentInclusionsFormProps {
  totalAmount: number;
  tcsCollected: boolean;
  installments: PaymentInstallment[];
  inclusions: InclusionItem[];
  importantNotes: Array<{ id: string; point: string; details: string }>;
  scopeOfService: Array<{ id: string; service: string; details: string }>;
  onTotalAmountChange: (value: number) => void;
  onTcsChange: (value: boolean) => void;
  onInstallmentChange: (id: string, field: keyof PaymentInstallment, value: string | number) => void;
  onInclusionChange: (id: string, field: keyof InclusionItem, value: string | number) => void;
  onAddInstallment: () => void;
  onAddInclusion: () => void;
  onRemoveInstallment: (id: string) => void;
  onRemoveInclusion: (id: string) => void;
  onNotesChange: (value: string) => void;
  onScopeChange: (value: string) => void;
  notesText: string;
  scopeText: string;
}

export default function PaymentInclusionsForm({
  totalAmount,
  tcsCollected,
  installments,
  inclusions,
  onTotalAmountChange,
  onTcsChange,
  onInstallmentChange,
  onInclusionChange,
  onAddInstallment,
  onAddInclusion,
  onRemoveInstallment,
  onRemoveInclusion,
  onNotesChange,
  onScopeChange,
  notesText,
  scopeText,
}: PaymentInclusionsFormProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Payment Plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="totalAmount">Total Amount (₹)</Label>
              <Input
                id="totalAmount"
                data-testid="input-total-amount"
                type="number"
                value={totalAmount}
                onChange={(e) => onTotalAmountChange(parseFloat(e.target.value) || 0)}
                placeholder="90000"
              />
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Checkbox
                id="tcs"
                data-testid="checkbox-tcs"
                checked={tcsCollected}
                onCheckedChange={(checked) => onTcsChange(checked as boolean)}
              />
              <Label htmlFor="tcs" className="cursor-pointer">TCS Collected</Label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Installments</h4>
              <Button size="sm" data-testid="button-add-installment" onClick={onAddInstallment}>
                <Plus className="w-4 h-4 mr-2" />
                Add Installment
              </Button>
            </div>
            {installments.map((installment, index) => (
              <div key={installment.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-md">
                <div className="space-y-2">
                  <Label htmlFor={`installment-name-${installment.id}`}>Name</Label>
                  <Input
                    id={`installment-name-${installment.id}`}
                    data-testid={`input-installment-${index}-name`}
                    value={installment.name}
                    onChange={(e) => onInstallmentChange(installment.id, 'name', e.target.value)}
                    placeholder="e.g., Installment 1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`installment-amount-${installment.id}`}>Amount (₹)</Label>
                  <Input
                    id={`installment-amount-${installment.id}`}
                    data-testid={`input-installment-${index}-amount`}
                    type="number"
                    value={installment.amount}
                    onChange={(e) => onInstallmentChange(installment.id, 'amount', parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2 flex items-end gap-2">
                  <div className="flex-1">
                    <Label htmlFor={`installment-due-${installment.id}`}>Due Date</Label>
                    <Input
                      id={`installment-due-${installment.id}`}
                      data-testid={`input-installment-${index}-due`}
                      value={installment.dueDate}
                      onChange={(e) => onInstallmentChange(installment.id, 'dueDate', e.target.value)}
                      placeholder="e.g., Initial Payment"
                    />
                  </div>
                  {installments.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid={`button-remove-installment-${index}`}
                      onClick={() => onRemoveInstallment(installment.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>Inclusions Summary</CardTitle>
          <Button size="sm" data-testid="button-add-inclusion" onClick={onAddInclusion}>
            <Plus className="w-4 h-4 mr-2" />
            Add Inclusion
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {inclusions.map((inclusion, index) => (
            <div key={inclusion.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 border rounded-md">
              <div className="space-y-2">
                <Label htmlFor={`inclusion-category-${inclusion.id}`}>Category</Label>
                <Input
                  id={`inclusion-category-${inclusion.id}`}
                  data-testid={`input-inclusion-${index}-category`}
                  value={inclusion.category}
                  onChange={(e) => onInclusionChange(inclusion.id, 'category', e.target.value)}
                  placeholder="e.g., Flight"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`inclusion-count-${inclusion.id}`}>Count</Label>
                <Input
                  id={`inclusion-count-${inclusion.id}`}
                  data-testid={`input-inclusion-${index}-count`}
                  type="number"
                  value={inclusion.count}
                  onChange={(e) => onInclusionChange(inclusion.id, 'count', parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor={`inclusion-details-${inclusion.id}`}>Details</Label>
                <Input
                  id={`inclusion-details-${inclusion.id}`}
                  data-testid={`input-inclusion-${index}-details`}
                  value={inclusion.details}
                  onChange={(e) => onInclusionChange(inclusion.id, 'details', e.target.value)}
                  placeholder="e.g., All Flights Mentioned"
                />
              </div>
              <div className="space-y-2 flex items-end gap-2">
                <div className="flex-1">
                  <Label htmlFor={`inclusion-status-${inclusion.id}`}>Status</Label>
                  <Input
                    id={`inclusion-status-${inclusion.id}`}
                    data-testid={`input-inclusion-${index}-status`}
                    value={inclusion.status}
                    onChange={(e) => onInclusionChange(inclusion.id, 'status', e.target.value)}
                    placeholder="e.g., Awaiting Confirmation"
                  />
                </div>
                {inclusions.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid={`button-remove-inclusion-${index}`}
                    onClick={() => onRemoveInclusion(inclusion.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Important Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            data-testid="input-important-notes"
            value={notesText}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Enter important notes (one per line, format: Point - Details)"
            className="min-h-32"
          />
          <p className="text-xs text-muted-foreground mt-2">Format: Point - Details (one per line)</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scope of Service</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            data-testid="input-scope-service"
            value={scopeText}
            onChange={(e) => onScopeChange(e.target.value)}
            placeholder="Enter scope of service items (one per line, format: Service - Details)"
            className="min-h-32"
          />
          <p className="text-xs text-muted-foreground mt-2">Format: Service - Details (one per line)</p>
        </CardContent>
      </Card>
    </div>
  );
}
