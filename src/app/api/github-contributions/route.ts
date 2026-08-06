import { NextResponse } from 'next/server';

const githubUsername = 'lloydskie78';

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return NextResponse.json(
      { error: 'GitHub contributions are not configured.' },
      { status: 503 },
    );
  }

  const to = new Date();
  const from = new Date(to);
  from.setFullYear(from.getFullYear() - 1);

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        query Contributions($login: String!, $from: DateTime!, $to: DateTime!) {
          user(login: $login) {
            contributionsCollection(from: $from, to: $to) {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                    date
                  }
                }
              }
            }
          }
        }
      `,
      variables: { login: githubUsername, from: from.toISOString(), to: to.toISOString() },
    }),
    next: { revalidate: 21600 },
  });

  if (!response.ok) {
    return NextResponse.json({ error: 'Unable to load GitHub contributions.' }, { status: response.status });
  }

  const result = await response.json();
  const calendar = result.data?.user?.contributionsCollection?.contributionCalendar;

  if (!calendar) {
    return NextResponse.json({ error: 'GitHub returned no contribution calendar.' }, { status: 502 });
  }

  return NextResponse.json(calendar, {
    headers: { 'Cache-Control': 's-maxage=21600, stale-while-revalidate=86400' },
  });
}
