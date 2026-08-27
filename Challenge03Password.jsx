import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge03Password() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  return (
    <Section title="type your password " description="your password safe here.">
      <div className="form-row">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
        />
        <button onClick={() => setShowPassword((value) => !value)}>
          {showPassword ? 'Hide Password' : 'Show Password'}
        </button>
      </div>
    </Section>
  );
}
