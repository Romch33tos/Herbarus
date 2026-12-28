import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'outline';
type ButtonSize = 'md' | 'sm';

interface BaseProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: ReactNode;
    className?: string;
}

type ButtonAsButton = BaseProps &
    ButtonHTMLAttributes<HTMLButtonElement> & {
        as?: 'button';
    };

type ButtonAsAnchor = BaseProps &
    AnchorHTMLAttributes<HTMLAnchorElement> & {
        as: 'a';
        href: string;
    };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

function buildClassName(variant: ButtonVariant, size: ButtonSize, extra?: string): string {
    const base = ['btn', variant === 'primary' ? 'btn-primary' : 'btn-outline'];
    if (size === 'sm') base.push('btn-sm');
    if (extra) base.push(extra);
    return base.join(' ');
}

export function Button(props: ButtonProps) {
    const { variant = 'primary', size = 'md', children, className } = props;
    const cls = buildClassName(variant, size, className);

    if (props.as === 'a') {
        const { as: _as, variant: _v, size: _s, children: _c, className: _cn, ...rest } = props;
        return (
            <a className={cls} {...rest}>
                {children}
            </a>
        );
    }

    const { as: _as, variant: _v, size: _s, children: _c, className: _cn, ...rest } = props;
    return (
        <button type="button" className={cls} {...rest}>
            {children}
        </button>
    );
}
