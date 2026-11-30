import { FC, useEffect, useState } from 'react';
import { DropDown } from '../../components';
import { Layout } from '../../components/layouts';
import { useAppDispatch, useAppSelector } from '../../hooks/reduxToolkitHooks';
import type { DropDownItem } from '../../components/dropDown/DropDownProps';
import { getAccTypes } from '../../services';   // поправьте путь
import './profilePageStyles.scss';

export const ProfilePage: FC = () => {
  const dispatch = useAppDispatch();

  // ключ 'profile' должен совпадать с configureStore
  const accTypes = useAppSelector((s) => s.acc.acc_types);
  const loading  = useAppSelector((s) => s.acc.loading);
  const error    = useAppSelector((s) => s.acc.error);

  // direction — строка ("Backend"), не number
  const [selectedAccType, setSelectedAccType] = useState<string>();

  useEffect(() => {
    dispatch(getAccTypes());
  }, [dispatch]);

  const items: DropDownItem[] = (accTypes ?? []).map((dd) => ({
    text:  dd.name,
    value: dd.direction,
  }));

  return (
    <Layout>
      <div className='profile-page'>
        <div className='profile-page__sidebar'>
          {loading && <div>Загрузка направлений...</div>}
          {error   && <div className='profile-page__error'>Ошибка: {error}</div>}

          <DropDown
            className=''
            items={items}
            label='Направления аккредитаций'
            selectedChanged={(val) => setSelectedAccType(val || undefined)}
          />
        </div>
      </div>
    </Layout>
  );
};