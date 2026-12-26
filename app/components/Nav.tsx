import NavLinksBottom from '@/app/components/NavLinksBottom';
import NavLinksTop from '@/app/components/NavLinksTop';
import NavPanel from '@/app/components/NavPanel';
import NavSkills from '@/app/components/NavSkills';

const Nav = (): React.JSX.Element => {
  return (
    <NavPanel>
      <NavLinksTop />
      <div className='mx-auto w-[80%] border-b-[1px] border-darkBlue opacity-50 dark:border-white' />
      <NavSkills />
      <div className='mx-auto w-[80%] border-b-[1px] border-darkBlue opacity-50 dark:border-white smallHeight:hidden' />
      <NavLinksBottom />
    </NavPanel>
  );
};

export default Nav;
