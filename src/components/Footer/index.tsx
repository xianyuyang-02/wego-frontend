import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import '@umijs/max';
import React from 'react';

const Footer: React.FC = () => {
  const defaultMessage = '咸余洋ζ';
  const currentYear = new Date().getFullYear();
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright={`${currentYear} ${defaultMessage}`}
      links={[
        {
          key: 'github',
          title: '咸余洋ζ',
          href: 'https://github.com/666-4',
          blankTarget: true,
        },
        {
          key: 'shortDog',
          title: (
            <>
              <GithubOutlined /> 咸余洋blog
            </>
          ),
          href: 'https://666-4.github.io/',
          blankTarget: true,
        },
      ]}
    />
  );
};
export default Footer;
