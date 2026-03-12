const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding FestConnect database...');

    // Clear existing data
    await prisma.notification.deleteMany();
    await prisma.message.deleteMany();
    await prisma.teamMember.deleteMany();
    await prisma.team.deleteMany();
    await prisma.eventJoin.deleteMany();
    await prisma.event.deleteMany();
    await prisma.connection.deleteMany();
    await prisma.user.deleteMany();

    const password = await bcrypt.hash('pass123', 10);

    // Create 10 users
    const users = await Promise.all([
        prisma.user.create({ data: { name: 'Arjun Sharma', email: 'arjun@fest.com', password, department: 'CSE', year: 3, skills: ['AI', 'Web Dev', 'Python'], interests: ['Coding', 'Gaming', 'Music'], bio: 'Passionate about AI and building cool stuff!', networkingScore: 85 } }),
        prisma.user.create({ data: { name: 'Priya Patel', email: 'priya@fest.com', password, department: 'ECE', year: 2, skills: ['IoT', 'Cybersecurity', 'C++'], interests: ['Robotics', 'Photography', 'Dance'], bio: 'IoT enthusiast trying to connect the physical world.', networkingScore: 72 } }),
        prisma.user.create({ data: { name: 'Rahul Mehta', email: 'rahul@fest.com', password, department: 'CSE', year: 4, skills: ['AI', 'ML', 'Python', 'TensorFlow'], interests: ['Coding', 'Research', 'Chess'], bio: 'ML researcher, published 2 papers.', networkingScore: 95 } }),
        prisma.user.create({ data: { name: 'Anjali Singh', email: 'anjali@fest.com', password, department: 'Design', year: 2, skills: ['UI/UX', 'Figma', 'Illustration'], interests: ['Art', 'Photography', 'Dance'], bio: 'Designing experiences that matter.', networkingScore: 60 } }),
        prisma.user.create({ data: { name: 'Kiran Reddy', email: 'kiran@fest.com', password, department: 'MBA', year: 1, skills: ['Marketing', 'Strategy', 'Excel'], interests: ['Business', 'Cricket', 'Music'], bio: 'Aspiring entrepreneur with a knack for strategy.', networkingScore: 55 } }),
        prisma.user.create({ data: { name: 'Sneha Iyer', email: 'sneha@fest.com', password, department: 'CSE', year: 3, skills: ['Web Dev', 'React', 'Node.js'], interests: ['Coding', 'Music', 'Books'], bio: 'Full-stack developer who loves open source.', networkingScore: 78 } }),
        prisma.user.create({ data: { name: 'Dev Gupta', email: 'dev@fest.com', password, department: 'Mechanical', year: 3, skills: ['CAD', 'Robotics', 'C++'], interests: ['Robotics', 'Gaming', 'Tinkering'], bio: 'Building robots one screw at a time.', networkingScore: 48 } }),
        prisma.user.create({ data: { name: 'Nisha Kapoor', email: 'nisha@fest.com', password, department: 'ECE', year: 4, skills: ['VLSI', 'Verilog', 'IoT'], interests: ['Electronics', 'Photography', 'Travel'], bio: 'Chip design enthusiast and travel lover.', networkingScore: 66 } }),
        prisma.user.create({ data: { name: 'Aditya Roy', email: 'aditya@fest.com', password, department: 'CSE', year: 2, skills: ['Python', 'Cybersecurity', 'Linux'], interests: ['Coding', 'CTF', 'Gaming'], bio: 'CTF player and ethical hacker in training.', networkingScore: 82 } }),
        prisma.user.create({ data: { name: 'Meera Nair', email: 'meera@fest.com', password, department: 'Design', year: 3, skills: ['UI/UX', 'Figma', 'Motion Design'], interests: ['Art', 'Dance', 'Books'], bio: 'Creating beautiful interfaces and motion art.', networkingScore: 70 } }),
    ]);

    console.log(`✅ Created ${users.length} users`);

    // Create events
    const now = new Date('2026-03-12T21:47:00+05:30');
    const events = await Promise.all([
        prisma.event.create({ data: { name: 'Hackathon 2026', description: '36-hour coding marathon to build innovative solutions', venue: 'Main Auditorium', startTime: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 3.5 * 24 * 60 * 60 * 1000), category: 'Technical', maxCapacity: 200 } }),
        prisma.event.create({ data: { name: 'TechTalk: AI in 2026', description: 'Panel discussion on the future of Artificial Intelligence', venue: 'Seminar Hall A', startTime: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), category: 'Technical', maxCapacity: 150 } }),
        prisma.event.create({ data: { name: 'Battle of Bands', description: 'Compete and showcase your musical talent', venue: 'Open Air Theatre', startTime: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000), category: 'Cultural', maxCapacity: 500 } }),
        prisma.event.create({ data: { name: 'Business Plan Competition', description: 'Pitch your startup idea to real investors', venue: 'Conference Room B', startTime: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000), category: 'Business', maxCapacity: 80 } }),
        prisma.event.create({ data: { name: 'Valorant Tournament', description: 'Inter-college gaming championship', venue: 'Gaming Lab', startTime: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000), category: 'Gaming', maxCapacity: 64 } }),
        prisma.event.create({ data: { name: 'Art & Photography Expo', description: 'Showcase your creative works', venue: 'Gallery Hall', startTime: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000), category: 'Creative', maxCapacity: 300 } }),
        prisma.event.create({ data: { name: 'Robotics Challenge', description: 'Build and race autonomous robots', venue: 'Engineering Block', startTime: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 6 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000), category: 'Technical', maxCapacity: 60 } }),
        prisma.event.create({ data: { name: 'Dance Nite', description: 'Biggest dance competition of the fest', venue: 'Main Stage', startTime: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), endTime: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), category: 'Cultural', maxCapacity: 400 } }),
    ]);

    console.log(`✅ Created ${events.length} events`);

    // Some users join events
    await Promise.all([
        prisma.eventJoin.create({ data: { userId: users[0].id, eventId: events[0].id } }),
        prisma.eventJoin.create({ data: { userId: users[0].id, eventId: events[1].id } }),
        prisma.eventJoin.create({ data: { userId: users[2].id, eventId: events[0].id } }),
        prisma.eventJoin.create({ data: { userId: users[2].id, eventId: events[1].id } }),
        prisma.eventJoin.create({ data: { userId: users[5].id, eventId: events[0].id } }),
        prisma.eventJoin.create({ data: { userId: users[1].id, eventId: events[6].id } }),
        prisma.eventJoin.create({ data: { userId: users[6].id, eventId: events[6].id } }),
        prisma.eventJoin.create({ data: { userId: users[3].id, eventId: events[5].id } }),
        prisma.eventJoin.create({ data: { userId: users[9].id, eventId: events[5].id } }),
        prisma.eventJoin.create({ data: { userId: users[4].id, eventId: events[3].id } }),
    ]);

    // Create teams
    const team1 = await prisma.team.create({
        data: {
            name: 'AI Dream Team',
            description: 'Building an AI-powered campus navigation app for the hackathon',
            rolesNeeded: ['Frontend Dev', 'ML Engineer', 'UI/UX Designer'],
            maxSize: 4,
            creatorId: users[2].id,
        },
    });
    await prisma.teamMember.create({ data: { teamId: team1.id, userId: users[2].id, role: 'Lead / ML Engineer' } });
    await prisma.teamMember.create({ data: { teamId: team1.id, userId: users[0].id, role: 'Backend Dev' } });

    const team2 = await prisma.team.create({
        data: {
            name: 'Robo Warriors',
            description: 'Competing in the robotics challenge with an autonomous maze solver',
            rolesNeeded: ['Mechanical Engineer', 'Embedded Dev', 'CAD Designer'],
            maxSize: 5,
            creatorId: users[6].id,
        },
    });
    await prisma.teamMember.create({ data: { teamId: team2.id, userId: users[6].id, role: 'Lead / Mechanical' } });
    await prisma.teamMember.create({ data: { teamId: team2.id, userId: users[1].id, role: 'Embedded Dev' } });

    const team3 = await prisma.team.create({
        data: {
            name: 'StartupSquad',
            description: 'Building a fintech startup pitch for the Business Plan Competition',
            rolesNeeded: ['Business Analyst', 'Pitch Designer', 'Finance Expert'],
            maxSize: 3,
            creatorId: users[4].id,
        },
    });
    await prisma.teamMember.create({ data: { teamId: team3.id, userId: users[4].id, role: 'Lead / Strategy' } });

    console.log(`✅ Created 3 teams`);

    // Create some connections
    await prisma.connection.create({ data: { senderId: users[0].id, receiverId: users[2].id, status: 'accepted' } });
    await prisma.connection.create({ data: { senderId: users[0].id, receiverId: users[5].id, status: 'accepted' } });
    await prisma.connection.create({ data: { senderId: users[1].id, receiverId: users[7].id, status: 'accepted' } });
    await prisma.connection.create({ data: { senderId: users[3].id, receiverId: users[9].id, status: 'accepted' } });
    await prisma.connection.create({ data: { senderId: users[2].id, receiverId: users[8].id, status: 'pending' } });

    console.log('✅ Created connections');
    console.log('\n🎉 Seeding complete!');
    console.log('\nDemo accounts (password: pass123):');
    users.forEach(u => console.log(`  ${u.email} - ${u.name}`));
}

main()
    .catch(e => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
