import { storage } from './server/storage.js';

async function main() {
  try {
    console.log('🚗 Adding sample vehicle to database...');

    // Get existing users to assign as seller
    const users = await storage.getAllUsers();
    const sellers = users.filter(user => user.userType === 'private_seller' || user.userType === 'dealer');
    
    let seller;
    if (sellers.length === 0) {
      console.log('❌ No sellers found. Creating a sample seller first...');
      
      // Create a sample seller
      const sellerId = `seller-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      seller = await storage.createUser({
        id: sellerId,
        email: 'seller@caaview.lk',
        password: '$2a$10$K7L1OxvoQYmZ0l.vuT0KjuJfQJJLN1JKs9J.KZQKzJ1aF8P9.9GVu', // hashed 'password123'
        firstName: 'John',
        lastName: 'Seller',
        phoneNumber: '+94771234567',
        userType: 'private_seller'
      });
      
      console.log('✅ Sample seller created');
    } else {
      seller = sellers[0];
    }

    // Sample vehicle data with realistic Sri Lankan details
    const sampleVehicle = {
      sellerId: seller.id,
      title: 'Toyota Prius 2020 - Hybrid',
      description: 'Well-maintained Toyota Prius in excellent condition. Low mileage, fuel efficient hybrid vehicle perfect for city driving. Full service history available. Single owner, accident-free.',
      priceLkr: '4250000', // 4.25 million LKR
      make: 'Toyota',
      model: 'Prius',
      year: 2020,
      mileageKm: 45000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'CVT',
      fuelType: 'Hybrid',
      engineCapacityCc: 1800,
      exteriorColor: 'Pearl White',
      vin: 'JTDKARFP1L3012345',
      isFeatured: true,
      status: 'active',
      listingPackage: 'featured',
      isInspected: false,
      city: 'Colombo',
      district: 'Colombo'
    };

    // Create the vehicle
    const createdVehicle = await storage.createVehicle(sampleVehicle);
    console.log(`✅ Sample vehicle created with ID: ${createdVehicle.id}`);

    // Add sample images
    const sampleImages = [
      {
        vehicleId: createdVehicle.id,
        imageUrl: 'https://picsum.photos/800/600?random=toyota-prius-1',
        isPrimary: true
      },
      {
        vehicleId: createdVehicle.id,
        imageUrl: 'https://picsum.photos/800/600?random=toyota-prius-2',
        isPrimary: false
      },
      {
        vehicleId: createdVehicle.id,
        imageUrl: 'https://picsum.photos/800/600?random=toyota-prius-3',
        isPrimary: false
      }
    ];

    for (const image of sampleImages) {
      await storage.createVehicleImage(image);
    }
    console.log(`✅ Added ${sampleImages.length} sample images`);

    // Add sample features if they exist
    const features = await storage.getFeatures();
    if (features.length > 0) {
      const sampleFeatures = features.slice(0, 8); // Add first 8 features
      for (const feature of sampleFeatures) {
        await storage.addVehicleFeature(createdVehicle.id, feature.id);
      }
      console.log(`✅ Added ${sampleFeatures.length} features to vehicle`);
    }

    console.log('🎉 Sample vehicle successfully added to the website!');
    console.log(`Vehicle: ${sampleVehicle.make} ${sampleVehicle.model} ${sampleVehicle.year}`);
    console.log(`Price: Rs. ${Number(sampleVehicle.priceLkr).toLocaleString()}`);
    console.log(`Location: ${sampleVehicle.city}, ${sampleVehicle.district}`);

  } catch (error) {
    console.error('❌ Error adding sample vehicle:', error);
    throw error;
  }
}

main().then(() => {
  console.log('Sample vehicle addition completed!');
  process.exit(0);
}).catch(error => {
  console.error('Script failed:', error);
  process.exit(1);
});