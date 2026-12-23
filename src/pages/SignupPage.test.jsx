import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { signup } from '../api/auth';
import SignupPage from './SignupPage';

// 실제 서버로 요청이 나가지 않도록 signup API를 가짜 함수로 바꿉니다.
vi.mock('../api/auth', () => ({ signup: vi.fn() }));

// useNavigate를 쓰므로 라우터 안에서 렌더링합니다.
function renderSignup() {
    return render(
        <MemoryRouter>
            <SignupPage />
        </MemoryRouter>,
    );
}

describe('SignupPage', () => {
    beforeEach(() => {
        vi.mocked(signup).mockReset();
    });

    it('비밀번호와 비밀번호 확인이 다르면 오류 문구를 보여 주고 가입 요청을 보내지 않는다', async () => {
        const user = userEvent.setup();
        renderSignup();

        await user.type(screen.getByLabelText('이메일'), 'reader@example.com');
        await user.type(screen.getByLabelText('비밀번호'), 'secret-1234');
        await user.type(screen.getByLabelText('비밀번호 확인'), 'secret-5678');
        await user.click(screen.getByRole('button', { name: '가입하기' }));

        expect(await screen.findByRole('alert')).toHaveTextContent('비밀번호 확인이 일치하지 않습니다.');
        expect(signup).not.toHaveBeenCalled();
    });
});
