import { createRepository, getAuthenticatedUser } from '../server/github-helper';

async function main() {
  try {
    console.log('Getting authenticated user...');
    const user = await getAuthenticatedUser();
    console.log(`Authenticated as: ${user.login}`);
    
    console.log('\nCreating repository "canjesseatthis"...');
    const repo = await createRepository(
      'canjesseatthis',
      'Can Jess Eat This? - A senior-friendly food checker app to determine if foods are safe for Jess based on her dietary restrictions and allergies.',
      false // public repository
    );
    
    console.log(`\n✅ Repository created successfully!`);
    console.log(`Repository URL: ${repo.html_url}`);
    console.log(`Clone URL: ${repo.clone_url}`);
    console.log(`SSH URL: ${repo.ssh_url}`);
    
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
    process.exit(1);
  }
}

main();
