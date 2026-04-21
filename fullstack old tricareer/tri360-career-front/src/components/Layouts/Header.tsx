import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { toggleRTL, toggleTheme, toggleSidebar } from '../../store/themeConfigSlice';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import Dropdown from '../Dropdown';
import IconMenu from '../Icon/IconMenu';
import IconCalendar from '../Icon/IconCalendar';
import IconEdit from '../Icon/IconEdit';
import IconXCircle from '../Icon/IconXCircle';
import IconSun from '../Icon/IconSun';
import IconMoon from '../Icon/IconMoon';

import IconUser from '../Icon/IconUser';
import IconMail from '../Icon/IconMail';
import IconLockDots from '../Icon/IconLockDots';
import IconLogout from '../Icon/IconLogout';
import IconCaretDown from '../Icon/IconCaretDown';
import { initAuth, logoutUser } from '../../Redux/actions';
import { IRootState } from '../../Redux/store';
import { useRedux } from '../../hooks';
import { ItemsRoutesPropsMenu, ListeRoutePrived, RoutesPropsMenu } from '../../global.var';
import { GetUrlImage } from '../Utils/getFile';

type HeaderProps = {
  ModeEntretien?: boolean;
};
const Header = ({ ModeEntretien }: HeaderProps) => {
  const location = useLocation();
  const { dispatch, appSelector } = useRedux();

  const { userConnected, userLoggedIn } = useSelector((state: any) => ({
    userConnected: state.Auth.user,
    userLoggedIn: state.Auth.userLoggedIn,
  }));

  console.log('userConnected Header', userConnected);
  console.log('userLoggedIn Header', userLoggedIn);

  const [ListeRoutePrivedFiltred, setListeRoutePrivedFiltred] = useState<RoutesPropsMenu[]>([]);

  useEffect(() => {
    const selector = document.querySelector('ul.horizontal-menu a[href="' + window.location.pathname + '"]');
    if (selector) {
      selector.classList.add('active');
      const all: any = document.querySelectorAll('ul.horizontal-menu .nav-link.active');
      all.forEach((element: any) => {
        element.classList.remove('active');
      });
      const all2: any = document.querySelectorAll('ul.horizontal-menuTop .nav-link.active');
      all2.forEach((element: any) => {
        element.classList.remove('active');
      });

      const ul: any = selector.closest('ul.sub-menu');
      if (ul) {
        let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link');
        if (ele) {
          ele = ele[0];
          setTimeout(() => {
            ele?.classList.add('active');
          });
        }
      } else {
        selector.classList.add('active');
      }
    }
    const selectorTop = document.querySelector('ul.horizontal-menuTop a[href="' + window.location.pathname + '"]');
    if (selectorTop) {
      selectorTop.classList.add('active');
      const all: any = document.querySelectorAll('ul.horizontal-menuTop .nav-link.active');
      all.forEach((element: any) => {
        element.classList.remove('active');
      });
      const all2: any = document.querySelectorAll('ul.horizontal-menu .nav-link.active');
      all2.forEach((element: any) => {
        element.classList.remove('active');
      });

      const ul: any = selectorTop.closest('ul.sub-menu');
      if (ul) {
        let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link');
        if (ele) {
          ele = ele[0];
          setTimeout(() => {
            ele?.classList.add('active');
          });
        }
      } else {
        selectorTop.classList.add('active');
      }
    }
  }, [location]);

  const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

  const themeConfig = useSelector((state: IRootState) => state.themeConfig);

  useEffect(() => {
    if (userConnected) {
      console.log('userConnected.roles[0]', userConnected.roles[0]);
     // setListeRoutePrivedFiltred(ListeRoutePrived.filter((x: RoutesPropsMenu) => x.roles!.toString().indexOf(userConnected.roles[0]) >= 0));
      
    
   // setListeRoutePrivedFiltred(ListeRoutePrived.filter((x: RoutesPropsMenu) => x.roles!.toString().indexOf(userConnected.role.description.toString()) >= 0));

  
  }
     setListeRoutePrivedFiltred(ListeRoutePrived);
  }, [userConnected]);

  const { t } = useTranslation();
  const handleLogout = () => {
    dispatch(logoutUser());
    window.location.href = '/auth/boxed-signin';
  };
  return (
    <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
      <div className="shadow-sm">
        <div className="relative bg-white flex w-full items-center px-5 py-2.5 dark:bg-black">
          {!ModeEntretien && (
            <>
              <div className="horizontal-logo flex lg:hidden justify-between items-center ltr:mr-2 rtl:ml-2">
                <Link to="/" className="main-logo flex items-center shrink-0">
                  <img className="w-20 ltr:-ml-1 rtl:-mr-1 inline" src="/assets/images/logo-tricareer.png" alt="logo" />
                </Link>
                <button
                  type="button"
                  className="collapse-icon flex-none dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary flex lg:hidden ltr:ml-2 rtl:mr-2 p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                  onClick={() => {
                    dispatch(toggleSidebar());
                  }}
                >
                  <IconMenu className="w-5 h-5" />
                </button>
              </div>

              <div className="ltr:mr-2 rtl:ml-2 hidden sm:block">
                <ul className="flex items-center space-x-2 rtl:space-x-reverse dark:text-[#d0d2d6]">
                  <li>
                    <Link to="/apps/calendar" className="block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
                      <IconCalendar />
                    </Link>
                  </li>
                  <li>
                    <Link to="/apps/todolist" className="block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
                      <IconEdit />
                    </Link>
                  </li>
                </ul>
              </div>
            </>
          )}
          <div
            className={`sm:flex-1 ltr:sm:ml-0 ltr:ml-auto sm:rtl:mr-0 rtl:mr-auto flex items-center space-x-1.5 lg:space-x-2 rtl:space-x-reverse dark:text-[#d0d2d6] ${ModeEntretien && 'justify-end'}`}
          >
            <div className="sm:ltr:mr-auto sm:rtl:ml-auto"></div>
            <div>
              {themeConfig.theme === 'light' ? (
                <button
                  className={`${
                    themeConfig.theme === 'light' && 'flex items-center p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60'
                  }`}
                  onClick={() => {
                    dispatch(toggleTheme('dark'));
                  }}
                >
                  <IconSun />
                </button>
              ) : (
                ''
              )}
              {themeConfig.theme === 'dark' && (
                <button
                  className={`${
                    themeConfig.theme === 'dark' && 'flex items-center p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60'
                  }`}
                  onClick={() => {
                    dispatch(toggleTheme('light'));
                  }}
                >
                  <IconMoon />
                </button>
              )}
            </div>

            <div className="dropdown shrink-0 flex">
              {userConnected && (
                <Dropdown
                  offset={[0, 8]}
                  placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                  btnClassName="relative group block"
                  button={
                    userConnected.imageUrl ? (
                      <img className="rounded-md w-9 h-9 object-cover" src={GetUrlImage(userConnected.imageUrl)} alt="userProfile" />
                    ) : (
                      <span className=" h-9  rounded-full flex-none dark:text-[#d0d2d6] hover:text-white dark:hover:text-white flexltr:ml-2 rtl:mr-2 p-2 bg-white-light/40 dark:bg-dark/40 hover:bg-primary dark:hover:bg-primary">
                        {userConnected?.firstName.charAt(0)}.{userConnected?.lastName.charAt(0)}
                      </span>
                    )
                  }
                >
                  <ul className="text-dark dark:text-white-dark !py-0 w-[230px] font-semibold dark:text-white-light/90">
                    <li>
                      <div className="flex items-center px-4 py-4">
                        {userConnected.imageUrl ? (
                          <img className=" w-8 h-8 object-cover" src={GetUrlImage(userConnected.imageUrl)} alt="userProfile" />
                        ) : (
                          <img className="rounded-md w-10 h-10 object-cover" src="assets/images/auth/man1.png" alt="" />
                        )}

                        <div className="ltr:pl-4 rtl:pr-4 truncate">
                          <h4 className="text-base ltr:ml-2 rtl:ml-2">
                            {userConnected?.firstName} {userConnected?.lastName}
                          </h4>
                          <div className="text-xs bg-success-light rounded text-success px-1 ltr:ml-2 rtl:ml-2">{userConnected?.roles[0]}</div>
                        </div>
                      </div>
                    </li>

                    <li>
                      <Link to="/users/profile" className="dark:hover:text-white">
                        <IconUser className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 shrink-0" />
                        Profile
                      </Link>
                    </li>
                    {/* <li>
                      <Link to="/apps/mailbox" className="dark:hover:text-white">
                        <IconMail className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 shrink-0" />
                        Inbox
                      </Link>
                    </li>
                    <li>
                      <Link to="/auth/boxed-lockscreen" className="dark:hover:text-white">
                        <IconLockDots className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 shrink-0" />
                        Lock Screen
                      </Link>
                    </li> */}
                    <li onClick={handleLogout} className="border-t border-white-light dark:border-white-light/10">
                      <Link to="#" className="text-danger !py-3">
                        <IconLogout className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2 rotate-90 shrink-0" />
                        Sign Out
                      </Link>
                    </li>
                  </ul>
                </Dropdown>
              )}
            </div>
          </div>
        </div>

        {/* horizontal menu */}
        <ul className="horizontal-menu hidden  font-semibold px-6 lg:space-x-1.5 lg:space-x-1  rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-black text-black dark:text-white-dark">
          {ListeRoutePrivedFiltred.length > 0 &&
            ListeRoutePrivedFiltred.map((item: RoutesPropsMenu) =>
              item.type === 'link' ? (
                <li key={item.id} className="menu nav-item relative">
                  <NavLink type="button" to={item.link} className="nav-link">
                    <span className="px-1">{t(item.label)}</span>
                  </NavLink>
                </li>
              ) : (
                <li key={item.id} className="menu nav-item relative">
                  <button type="button" className="nav-link">
                    <div className="flex items-center">
                      <span className="px-1">{t(item.label)}</span>
                    </div>
                    <div className="right_arrow">
                      <IconCaretDown />
                    </div>
                  </button>
                  <ul className="sub-menu">
                    {item.items?.map((subItem: ItemsRoutesPropsMenu) => (
                      <li key={subItem.id}>
                        <NavLink to={subItem.link}>{t(subItem.label)}</NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            )}

          {/* <li className="menu nav-item relative">
            <NavLink type="button" to="/analytics" className="nav-link">
              <span className="px-1">{t('dashboard')}</span>
            </NavLink>
          </li>
          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="px-1">{t('Applications')}</span>
              </div>
              <div className="right_arrow">
                <IconCaretDown />
              </div>
            </button>
            <ul className="sub-menu">
              <li>
                <NavLink to="/Soumissions">{t('Soumissions')}</NavLink>
              </li>
              <li>
                <NavLink to="/Applications">{t('Applications')}</NavLink>
              </li>
              <li>
                <NavLink to="/ArchiveSoumission">{t('Archives')}</NavLink>
              </li>
            </ul>
          </li>

          <li className="menu nav-item relative">
            <NavLink type="button" to="/entretiens" className="nav-link">
              <span className="px-1">{t('Entretiens')}</span>
            </NavLink>
          </li>
          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="px-1">{t('Gestion Tests')}</span>
              </div>
              <div className="right_arrow">
                <IconCaretDown />
              </div>
            </button>
            <ul className="sub-menu">
              <li>
                <NavLink to="/SectionManagement">{t('Sections')}</NavLink>
              </li>
              <li>
                <NavLink to="/Examan">{t('Examans')}</NavLink>
              </li>
            </ul>
          </li>

          <li className="menu nav-item relative">
            <NavLink type="button" to="/SessionInformations" className="nav-link">
              <span className="px-1">{t('Sessions')}</span>
            </NavLink>
          </li>

          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="px-1">{t('Parametres')}</span>
              </div>
              <div className="right_arrow">
                <IconCaretDown />
              </div>
            </button>
            <ul className="sub-menu">
              <li>
                <NavLink to="/users">{t('Utilisateurs')}</NavLink>
              </li>
              <li>
                <NavLink to="/roles">{t('Roles')}</NavLink>
              </li>
              <li>
                <NavLink to="/niveaux">{t('Niveaux')}</NavLink>
              </li>
              <li>
                <NavLink to="/pipline">{t('Piplines')}</NavLink>
              </li>

              <li>
                <NavLink to="/statusapplications">{t('Statuts Applocation')}</NavLink>
              </li>
            </ul>
          </li> */}
        </ul>
      </div>
    </header>
  );
};

export default Header;
