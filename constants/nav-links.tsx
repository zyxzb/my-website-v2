import { AiOutlineHome, AiOutlineMessage } from 'react-icons/ai';
import { MdWorkOutline, MdPersonOutline } from 'react-icons/md';

export const navLinks = [
  {
    nameKey: 'home', // key for translation
    url: '/',
    icon: <AiOutlineHome />,
  },
  {
    nameKey: 'projects',
    url: '/projects',
    icon: <MdWorkOutline />,
  },
  {
    nameKey: 'contact',
    url: '/contact',
    icon: <AiOutlineMessage />,
  },
  {
    nameKey: 'about',
    url: '/about',
    icon: <MdPersonOutline />,
  },
];
