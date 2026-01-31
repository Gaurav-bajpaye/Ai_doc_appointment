import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample doctors
  const doctors = await Promise.all([
    prisma.doctor.create({
      data: {
        name: 'Dr. Sarah Johnson',
        specialty: 'General Physician',
        email: 'sarah.johnson@clinic.com',
        phone: '+1234567890',
        available: true,
        timeSlots: {
          create: [
            { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
            { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' },
            { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
            { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' },
            { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' },
          ],
        },
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. Michael Chen',
        specialty: 'Cardiologist',
        email: 'michael.chen@clinic.com',
        phone: '+1234567891',
        available: true,
        timeSlots: {
          create: [
            { dayOfWeek: 1, startTime: '10:00', endTime: '18:00' },
            { dayOfWeek: 3, startTime: '10:00', endTime: '18:00' },
            { dayOfWeek: 5, startTime: '10:00', endTime: '18:00' },
          ],
        },
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. Emily Williams',
        specialty: 'Dermatologist',
        email: 'emily.williams@clinic.com',
        phone: '+1234567892',
        available: true,
        timeSlots: {
          create: [
            { dayOfWeek: 2, startTime: '08:00', endTime: '16:00' },
            { dayOfWeek: 4, startTime: '08:00', endTime: '16:00' },
          ],
        },
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. James Wilson',
        specialty: 'Pediatrician',
        email: 'james.wilson@clinic.com',
        phone: '+1234567893',
        available: true,
        timeSlots: {
          create: [
            { dayOfWeek: 1, startTime: '08:00', endTime: '14:00' },
            { dayOfWeek: 2, startTime: '08:00', endTime: '14:00' },
            { dayOfWeek: 3, startTime: '08:00', endTime: '14:00' },
            { dayOfWeek: 4, startTime: '08:00', endTime: '14:00' },
            { dayOfWeek: 5, startTime: '08:00', endTime: '14:00' },
          ],
        },
      },
    }),
  ]);

  console.log(`✅ Created ${doctors.length} doctors with time slots`);

  // Create sample patient
  const patient = await prisma.patient.create({
    data: {
      name: 'John Doe',
      phone: '+9876543210',
      whatsappId: '9876543210',
      email: 'john.doe@email.com',
    },
  });

  console.log(`✅ Created sample patient: ${patient.name}`);

  // Create sample appointment
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  const appointment = await prisma.appointment.create({
    data: {
      doctorId: doctors[0].id,
      patientId: patient.id,
      date: tomorrow,
      time: '10:00',
      status: 'CONFIRMED',
      notes: 'Regular checkup',
    },
  });

  console.log(`✅ Created sample appointment for ${tomorrow.toDateString()}`);

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
