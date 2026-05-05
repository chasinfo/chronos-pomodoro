import type React from 'react';
import styles from './Heading.module.css';

type HeadingProps = {
  readonly children: React.ReactNode;
};

// utilizando desestruturação
export function Heading({ children }: HeadingProps) {
  console.log(children);

  return <h1 className={styles.heading}>{children}</h1>;
}

/** OUTROS EXEMPLOS
// sem desestruturação
export function Heading(props: HeadingProps) {
  console.log(props.children);

  return <h1 className={styles.heading}>{props.children}</h1>;
}

// utilizando outro tipo de desestruturação
export function Heading(props: HeadingProps) {
  const { children } = props;

  console.log(children);

  return <h1 className={styles.heading}>{children}</h1>;
}
*/
