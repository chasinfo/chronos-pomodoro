import { Heading } from './components/Heading';

import './styles/theme.css';
import './styles/global.css';
import { TimerIcon } from 'lucide-react';

export function App() {
  return (
    <>
      <Heading>
        Olá como vai
        <button>
          <TimerIcon />
        </button>
      </Heading>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia
        consequatur in nobis fugiat numquam consectetur recusandae quaerat
        mollitia voluptate dolore impedit, unde eos nisi. In sint autem suscipit
        molestias pariatur.
      </p>
    </>
  );
}
