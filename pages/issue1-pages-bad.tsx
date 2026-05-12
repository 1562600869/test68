import { GetServerSideProps } from 'next';

interface Props {
  data: any;
}

export default function Issue1PagesBad({ data }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 1: Pages Router Bad Example</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch('https://api.example.com/might-fail');
  const data = await res.json();
  
  return {
    props: { data },
  };
};