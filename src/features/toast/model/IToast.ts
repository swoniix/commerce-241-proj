export default interface IToast {
  id: any;
  message: string,
  title?: string,
  interval?: number,
  isUrgent?: boolean
}