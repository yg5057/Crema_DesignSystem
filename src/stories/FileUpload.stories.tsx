import type { Meta, StoryObj } from '@storybook/react';
import { FileItem, FileUploadEmpty } from '@/components/molecules';

const meta: Meta = {
  title: 'Molecules/FileUpload',
  tags: ['autodocs'],
};
export default meta;

export const Empty: StoryObj = {
  render: () => (
    <div className='w-[480px]'>
      <FileUploadEmpty />
    </div>
  ),
};

export const Registered: StoryObj = {
  render: () => (
    <div className='w-[480px]'>
      <FileItem name='재직증명서 [pdf, 10MB]' actionLabel='파일 변경' />
    </div>
  ),
};

export const Pending: StoryObj = {
  name: '인증 대기중',
  render: () => (
    <div className='w-[480px]'>
      <FileItem
        name='재직증명서 [pdf, 10MB]'
        actionLabel='인증 대기중'
        actionDisabled
        message={'제출하신 파일을 확인 중입니다.\n인증은 평균 1~2일 내로 완료됩니다.'}
      />
    </div>
  ),
};

export const Verified: StoryObj = {
  name: '인증 완료',
  render: () => (
    <div className='w-[480px]'>
      <FileItem
        name='재직증명서 [pdf, 10MB]'
        verified
        actionLabel='파일 변경'
        message={'재직 인증이 완료되었습니다.\n파일 변경 시, 인증 절차가 다시 진행됩니다.'}
      />
    </div>
  ),
};
