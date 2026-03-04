import React, { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function IAMValueAssessmentTool() {
  const [enterpriseDealsPerMonth, setEnterpriseDealsPerMonth] = useState(20);
  const [avgDealSize, setAvgDealSize] = useState(30000);
  const [legalReviewDays, setLegalReviewDays] = useState(7);
  const [targetReductionPercent, setTargetReductionPercent] = useState(25);
  const [renewalsPerQuarter, setRenewalsPerQuarter] = useState(40);
  const [renewalRiskPercent, setRenewalRiskPercent] = useState(10);

  const results = useMemo(() => {
    const daysSaved = legalReviewDays * (targetReductionPercent / 100);

    const acceleratedRevenue =
      enterpriseDealsPerMonth * avgDealSize * (daysSaved / 30);

    const renewalRiskRevenue =
      renewalsPerQuarter * avgDealSize * (renewalRiskPercent / 100);

    const totalImpact = acceleratedRevenue + renewalRiskRevenue;

    return {
      daysSaved: daysSaved.toFixed(1),
      acceleratedRevenue: Math.round(acceleratedRevenue),
      renewalRiskRevenue: Math.round(renewalRiskRevenue),
      totalImpact: Math.round(totalImpact),
    };
  }, [
    enterpriseDealsPerMonth,
    avgDealSize,
    legalReviewDays,
    targetReductionPercent,
    renewalsPerQuarter,
    renewalRiskPercent,
  ]);

  return (
    <div className="p-6 grid gap-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">DocuSign IAM Value Assessment Tool</h1>

      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-6 grid gap-4">
          <h2 className="text-xl font-semibold">Business Inputs</h2>

          <div>
            <Label>Enterprise Deals per Month</Label>
            <Input
              type="number"
              value={enterpriseDealsPerMonth}
              onChange={(e) => setEnterpriseDealsPerMonth(+e.target.value)}
            />
          </div>

          <div>
            <Label>Average Enterprise Deal Size ($)</Label>
            <Input
              type="number"
              value={avgDealSize}
              onChange={(e) => setAvgDealSize(+e.target.value)}
            />
          </div>

          <div>
            <Label>Average Legal Review Time (Days)</Label>
            <Input
              type="number"
              value={legalReviewDays}
              onChange={(e) => setLegalReviewDays(+e.target.value)}
            />
          </div>

          <div>
            <Label>Target % Reduction in Review Time</Label>
            <Input
              type="number"
              value={targetReductionPercent}
              onChange={(e) => setTargetReductionPercent(+e.target.value)}
            />
          </div>

          <div>
            <Label>Renewals per Quarter</Label>
            <Input
              type="number"
              value={renewalsPerQuarter}
              onChange={(e) => setRenewalsPerQuarter(+e.target.value)}
            />
          </div>

          <div>
            <Label>% Renewal Revenue at Risk Due to Visibility Gaps</Label>
            <Input
              type="number"
              value={renewalRiskPercent}
              onChange={(e) => setRenewalRiskPercent(+e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-lg bg-gray-50">
        <CardContent className="p-6 grid gap-4">
          <h2 className="text-xl font-semibold">Estimated Annual Impact</h2>

          <div className="text-lg">
            <p>
              <strong>Days Saved per Deal:</strong> {results.daysSaved} days
            </p>
            <p>
              <strong>Revenue Accelerated from Faster Deal Cycles:</strong> $
              {results.acceleratedRevenue.toLocaleString()}
            </p>
            <p>
              <strong>Renewal Revenue Protected:</strong> $
              {results.renewalRiskRevenue.toLocaleString()}
            </p>
            <hr className="my-2" />
            <p className="text-xl font-bold">
              Total Potential Annual Impact: $
              {results.totalImpact.toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
