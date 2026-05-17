import { Link, useLocation } from 'react-router-dom';
import sections from '@/layouts/Aspects/Navigation/navigation/navigation';

import cx from 'clsx';
import classes from './Navigation.module.scss';

const isNavActive = (pathname: string, path: string) => {
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
};

const Navigation = () => {
  const { pathname } = useLocation();

  return (
    <nav className={classes.nav} aria-label="Main navigation">
      {sections.map((section) => (
        <section key={section.title} className={classes.section}>
          <span className={classes.sectionTitle}>{section.title}</span>

          <ul className={classes.list}>
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(pathname, item.path);

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cx(classes.link, active && classes.active)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className={classes.iconWrap}>
                      <Icon className={classes.icon} size={18} stroke={1.75} />
                    </span>
                    <span className={classes.label}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
};

export default Navigation;
