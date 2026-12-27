export interface Message {
  name: string
  message: string
}

export const EMPTY_MESSAGE: Message = { name: '', message: '' }

export const isComplete = ({ name, message }: Message): boolean =>
  Boolean(name.trim() && message.trim())

/** `mailto:` traži `%0D%0A` za nov red (RFC 6068). */
export const mailtoHref = (to: string, subject: string, body: string): string =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replaceAll('\n', '\r\n'))}`
