import type { Preview } from '@storybook/react-vite';
import '@h_designsystem/ui/styles.css';
import './design-system.config';
import './controls.css';
const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    viewport: { options: { desktop: { name: '웹 1280px', styles: { width: '1280px', height: '900px' }, type: 'desktop' }, tablet: { name: '태블릿 992px', styles: { width: '992px', height: '900px' }, type: 'tablet' }, mobile: { name: '모바일 768px', styles: { width: '768px', height: '900px' }, type: 'mobile' } } },
    layout: 'padded',
    controls: { expanded: false },
    options: {
      storySort: (a, b) => {
        // 메뉴 경로는 기존 순서로, 같은 메뉴 안에서는 Playground와 Docs 순으로 표시합니다.
        const order = [
          'Foundation', '컴포넌트',
          'ColorAtomic', 'ColorSemantic', 'TypographyKo', 'TypographyEn', 'Padding', 'BorderRadius', 'BorderWidth', 'Shadow', 'Gap', 'Icons', 'Units',
          'Button', 'IconButton', 'TextButton', 'Tab', 'TextInput', 'UnderlineTextInput', 'TextArea', 'AutoHeightTextArea', 'Select', 'Chip', 'ContentTag', 'Hashtag', 'Badge', 'Toggle', 'Checkbox', 'Radio',
          'Playground', 'Docs',
        ];
        const left = [...a.title.split('/'), a.name];
        const right = [...b.title.split('/'), b.name];
        for (let i = 0; i < Math.min(left.length, right.length); i++) {
          if (left[i] === right[i]) continue;
          const x = order.indexOf(left[i]);
          const y = order.indexOf(right[i]);
          return (x < 0 ? order.length : x) - (y < 0 ? order.length : y);
        }
        return left.length - right.length;
      },
    },
    docs: { codePanel: true, source: { type: 'dynamic' } },
    a11y: { test: 'todo' },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          fontFamily: 'Arial, "Malgun Gothic", sans-serif',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          padding: 16,
          minWidth: 0,
        }}
      >
        <Story />
      </div>
    ),
  ],
};
export default preview;
