export default async function () {
  const { path } = useRoute()
  return await queryCollection('content').path(path).first()
}
