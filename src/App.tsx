import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateMoldCost } from './logic/moldCalculations';
import type { MoldInput } from './logic/moldCalculations';

function App() {
  const [values, setValues] = useState<MoldInput>({
    areaSize: 'medium',
    moldLocation: 'basement',
    moldSeverity: 'behind-walls',
    propertyType: 'single-family',
    testingRequired: true,
    insuranceInvolvement: 'possibly',
    responseType: 'standard'
  });

  const handleChange = (field: keyof MoldInput, value: string | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateMoldCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} areaSize={values.areaSize} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
