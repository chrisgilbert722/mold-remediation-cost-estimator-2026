import React from 'react';
import type { MoldResult } from '../logic/moldCalculations';

interface ResultsPanelProps {
    result: MoldResult;
    areaSize: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getSizeLabel = (size: string): string => {
    const labels: Record<string, string> = {
        'small': 'Small Area',
        'medium': 'Medium Area',
        'large': 'Large Area',
        'severe': 'Severe Infestation'
    };
    return labels[size] || size;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, areaSize }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Mold Remediation Cost ({getSizeLabel(areaSize)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Typical timeline: {result.timelineDays}
                </p>
            </div>
        </div>
    );
};
