import React from 'react'
import Link from 'next/link'
import { AiOutlineShopping, AiOutlineCar, AiOutlinePhone, AiOutlineTeam } from 'react-icons/ai'
import dynamic from 'next/dynamic'
import { useStateContext} from '../context/StateContext';
import styles from '../styles/Navbar.module.css';

const Cart = dynamic(() => import('./Cart'), { ssr: false })

const Navbar = () => {
  const { showCart, setShowCart, totalQuantities } = useStateContext();

  const NavItem = ({ icon, label, onClick, href }: { icon: React.ReactNode, label: string, onClick?: () => void, href?: string }) => {
    const content = (
      <div className={styles.navItem}>
        <div className={styles.icon}>
          {icon}
        </div>
        <span className={styles.label}>
          {label}
        </span>
      </div>
    );

    if (href) {
      return (
        <Link href={href} style={{ textDecoration: 'none' }}>
          {content}
        </Link>
      );
    }

    return (
      <button type="button" onClick={onClick} className={styles.navItem} style={{ width: 'auto' }}>
        <div className={styles.icon}>
          {icon}
        </div>
        <span className={styles.label}>
          {label}
        </span>
      </button>
    );
  };

  return (
    <nav className={styles.navbarContainer}>
      <div className={styles.logo}>
        <Link href="/">VIDECOL</Link>
      </div>

      <div className={styles.navIcons}>
        <NavItem 
          icon={<AiOutlineTeam />} 
          label="Quienes Somos" 
          href="/about" 
        />

        <NavItem 
          icon={<AiOutlinePhone />} 
          label="Contacto" 
          href="/contact" 
        />
        
        <NavItem 
          icon={<AiOutlineCar />} 
          label="Rastrear Envíos" 
          href="/tracking" 
        />

        <div className={styles.cartWrapper}>
          <NavItem 
            icon={<AiOutlineShopping />} 
            label="Carrito" 
            onClick={() => setShowCart(true)} 
          />
          {totalQuantities > 0 && (
            <span className={styles.cartBadge}>
              {totalQuantities}
            </span>
          )}
        </div>
      </div>

      {showCart && <Cart />}
    </nav>
  )
}

export default Navbar
