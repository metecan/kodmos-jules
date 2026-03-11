const fs = require('fs');
const path = require('path');

const folders = ['Dashboard_Overview', 'Environment_Variables_Settings', 'Login_Page', 'Project_Analytics', 'Project_Logs'];

folders.forEach(folder => {
  const file = path.join(__dirname, '..', 'src', 'app', folder, 'page.tsx');
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Fix broken background image URLs from the previous script
    content = content.replace(/style=\{\{"backgroundImage":"url\('https"\}\}/g, `style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBDMDYuAUx7F7ZYSEi_S60hrMDBPuOKK5h_AKu2L_mxOc3u46CiAXqC20cp6VoZcgwF13Hw7V9zGEHwoChU4MgpVZQycTyPcpcWhGKFPIrzrFjh9AUtvbDJgK0z1n6hZIPvGF51cmEl-rT-dgIFWRfdKEAMUvk744lctKKUFhoJ67sv_RbRH4BxOs-gXbov88LrEtVn8uE1OvZiUUjuwTqWJUEhzt8qZdk8i7t_cIMFdbYjbEXhX79SlkmbQEHSfJHSVTWMU9yTAQ')" }}`);

    fs.writeFileSync(file, content);
  }
});
