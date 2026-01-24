import Image from 'next/image';
import { Ysabeau_Office } from  'next/font/google';
import styles from './header.module.css';

const ysabeauOffice = Ysabeau_Office({
  subsets: ['latin'],
  weight: "700",
  style: "italic"
})

export const Header = () => {
  return (
    <header className={styles.root}>
      <div className={`${ysabeauOffice.className} ${styles.logo}`}>
        Birds Journal
      </div>
      <Image
        src='/logo-parrot.png'
        alt='Logo'
        width={125}
        height={100}
      />
    </header>
  )
};