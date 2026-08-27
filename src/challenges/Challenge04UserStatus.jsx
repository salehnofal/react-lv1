import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge04UserStatus() {
  function UserStatus({ isOnline }) {
    return (
      <p className={isOnline ? 'status-online' : 'status-offline'}>
        {isOnline ? 'User is Online' : 'User is Offline'}
      </p>
    );
  }

  const [isOnline, setIsOnline] = useState(true);

  return (
    <Section title=" User Status" description="you can change the status by click the button.">
      <UserStatus isOnline={isOnline} />
      <button onClick={() => setIsOnline((value) => !value)}>Toggle Status</button>
    </Section>
  );
}
