const Small = ({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element => {
  return <small className='mb-4 block text-lightBlue'>{children}</small>;
};

export default Small;
