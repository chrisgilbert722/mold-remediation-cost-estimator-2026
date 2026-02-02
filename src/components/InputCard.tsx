import React from 'react';
import type { MoldInput } from '../logic/moldCalculations';

interface InputCardProps {
    values: MoldInput;
    onChange: (field: keyof MoldInput, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="areaSize">Affected Area Size</label>
                    <select
                        id="areaSize"
                        value={values.areaSize}
                        onChange={(e) => onChange('areaSize', e.target.value)}
                    >
                        <option value="small">Small (under 10 sq ft)</option>
                        <option value="medium">Medium (10–100 sq ft)</option>
                        <option value="large">Large (100–1,000 sq ft)</option>
                        <option value="severe">Severe (over 1,000 sq ft)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="moldLocation">Location of Mold</label>
                    <select
                        id="moldLocation"
                        value={values.moldLocation}
                        onChange={(e) => onChange('moldLocation', e.target.value)}
                    >
                        <option value="bathroom">Bathroom</option>
                        <option value="kitchen">Kitchen</option>
                        <option value="basement">Basement</option>
                        <option value="attic">Attic</option>
                        <option value="hvac">HVAC System</option>
                        <option value="whole-home">Whole Home</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="moldSeverity">Mold Severity</label>
                    <select
                        id="moldSeverity"
                        value={values.moldSeverity}
                        onChange={(e) => onChange('moldSeverity', e.target.value)}
                    >
                        <option value="surface">Surface-Level</option>
                        <option value="behind-walls">Behind Walls</option>
                        <option value="structural">Structural Spread</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="propertyType">Property Type</label>
                    <select
                        id="propertyType"
                        value={values.propertyType}
                        onChange={(e) => onChange('propertyType', e.target.value)}
                    >
                        <option value="apartment">Apartment</option>
                        <option value="single-family">Single-Family Home</option>
                        <option value="multi-unit">Multi-Unit Property</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="insuranceInvolvement">Insurance Involvement</label>
                    <select
                        id="insuranceInvolvement"
                        value={values.insuranceInvolvement}
                        onChange={(e) => onChange('insuranceInvolvement', e.target.value)}
                    >
                        <option value="likely">Likely Covered</option>
                        <option value="possibly">Possibly Covered</option>
                        <option value="unknown">Not Covered / Unknown</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="responseType">Response Type</label>
                    <select
                        id="responseType"
                        value={values.responseType}
                        onChange={(e) => onChange('responseType', e.target.value)}
                    >
                        <option value="standard">Standard</option>
                        <option value="emergency">Emergency / Same-Day</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="testingRequired"
                        checked={values.testingRequired}
                        onChange={(e) => onChange('testingRequired', e.target.checked)}
                    />
                    <label htmlFor="testingRequired">Professional Mold Testing Required</label>
                </div>
            </div>
        </div>
    );
};
