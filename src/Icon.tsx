import type { ReactNode, SVGProps } from 'react'

type IconName = 'chevron' | 'external'

const paths: Record<IconName, ReactNode> = {
    chevron: <path d="M9 6l6 6-6 6" />,
    external: (
        <>
            <path d="M7 17L17 7" />
            <path d="M8 7h9v9" />
        </>
    ),
}

interface IconProps extends SVGProps<SVGSVGElement> {
    name: IconName
    size?: number
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...rest}
        >
            {paths[name]}
        </svg>
    )
}
