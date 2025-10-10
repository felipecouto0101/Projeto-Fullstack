import React from 'react'

export const Card = ({ children, ...props }: any) => <div {...props}>{children}</div>
export const CardHeader = ({ children, ...props }: any) => <div {...props}>{children}</div>
export const CardTitle = ({ children, ...props }: any) => <h2 {...props}>{children}</h2>
export const CardDescription = ({ children, ...props }: any) => <p {...props}>{children}</p>
export const CardContent = ({ children, ...props }: any) => <div {...props}>{children}</div>